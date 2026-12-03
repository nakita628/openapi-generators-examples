import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2beta1Key() {
  return ['v2beta1'] as const
}

export function getGetV2beta1AccountsAccountIdClientsKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/clients', params, keyArgs] as const
}

export function useGetV2beta1AccountsAccountIdClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdClientsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1.accounts(params).clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdClientsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1.accounts(params).clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2beta1AccountsAccountIdClientsKey() {
  return ['v2beta1', '/v2beta1/accounts/{accountId}/clients', 'POST'] as const
}

export function usePostV2beta1AccountsAccountIdClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2beta1AccountsAccountIdClientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .clients.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2beta1AccountsAccountIdClientsClientAccountIdKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}',
    params,
    params2,
  ] as const
}

export function useGetV2beta1AccountsAccountIdClientsClientAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdClientsClientAccountIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .clients(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdClientsClientAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdClientsClientAccountIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .clients(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2beta1AccountsAccountIdClientsClientAccountIdKey() {
  return ['v2beta1', '/v2beta1/accounts/{accountId}/clients/{clientAccountId}', 'PUT'] as const
}

export function usePutV2beta1AccountsAccountIdClientsClientAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2beta1AccountsAccountIdClientsClientAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']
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
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .clients(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2beta1AccountsAccountIdClientsClientAccountIdInvitationsKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/invitations',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2beta1AccountsAccountIdClientsClientAccountIdInvitations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdClientsClientAccountIdInvitationsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .clients(params2)
          .invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdClientsClientAccountIdInvitations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdClientsClientAccountIdInvitationsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .clients(params2)
          .invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2beta1AccountsAccountIdClientsClientAccountIdInvitationsKey() {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/invitations',
    'POST',
  ] as const
}

export function usePostV2beta1AccountsAccountIdClientsClientAccountIdInvitations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2beta1AccountsAccountIdClientsClientAccountIdInvitationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['post']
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
                ReturnType<typeof client.v2beta1.accounts>['clients']
              >['invitations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2beta1.accounts>['clients']
              >['invitations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .clients(params2)
          .invitations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
  >[0],
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/invitations/{invitationId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdKey(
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
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .clients(params2)
          .invitations(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdKey(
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
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .clients(params2)
          .invitations(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1AccountsAccountIdClientsClientAccountIdUsersKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/users',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2beta1AccountsAccountIdClientsClientAccountIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdClientsClientAccountIdUsersKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .clients(params2)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdClientsClientAccountIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdClientsClientAccountIdUsersKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .clients(params2)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
  >[0],
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/users/{userId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdKey(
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
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .clients(params2)
          .users(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdKey(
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
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .clients(params2)
          .users(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdKey() {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/users/{userId}',
    'PUT',
  ] as const
}

export function usePutV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
          >['put']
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
                ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .clients(params2)
          .users(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2beta1AccountsAccountIdCreativesKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/creatives', params, keyArgs] as const
}

export function useGetV2beta1AccountsAccountIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdCreativesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1.accounts(params).creatives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdCreativesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1.accounts(params).creatives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2beta1AccountsAccountIdCreativesKey() {
  return ['v2beta1', '/v2beta1/accounts/{accountId}/creatives', 'POST'] as const
}

export function usePostV2beta1AccountsAccountIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2beta1AccountsAccountIdCreativesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .creatives.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2beta1AccountsAccountIdCreativesCreativeIdKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/creatives/{creativeId}',
    params,
    params2,
  ] as const
}

export function useGetV2beta1AccountsAccountIdCreativesCreativeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdCreativesCreativeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .creatives(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdCreativesCreativeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdCreativesCreativeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .creatives(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2beta1AccountsAccountIdCreativesCreativeIdKey() {
  return ['v2beta1', '/v2beta1/accounts/{accountId}/creatives/{creativeId}', 'PUT'] as const
}

export function usePutV2beta1AccountsAccountIdCreativesCreativeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2beta1AccountsAccountIdCreativesCreativeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']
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
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .creatives(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['dealAssociations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/creatives/{creativeId}/dealAssociations',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2beta1AccountsAccountIdCreativesCreativeIdDealAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2beta1.accounts>['creatives']
            >['dealAssociations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['dealAssociations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsKey(
            params,
            params2,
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
              ReturnType<typeof client.v2beta1.accounts>['creatives']
            >['dealAssociations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .creatives(params2)
          .dealAssociations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdCreativesCreativeIdDealAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2beta1.accounts>['creatives']
            >['dealAssociations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['dealAssociations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsKey(
            params,
            params2,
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
              ReturnType<typeof client.v2beta1.accounts>['creatives']
            >['dealAssociations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .creatives(params2)
          .dealAssociations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAddKey() {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/creatives/{creativeId}/dealAssociations:add',
    'POST',
  ] as const
}

export function usePostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAdd<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations:add']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2beta1.accounts>['creatives']
            >['dealAssociations:add']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v2beta1.accounts>['creatives']
          >['dealAssociations:add']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2beta1.accounts>['creatives']
          >['dealAssociations:add']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2beta1.accounts>['creatives']
            >['dealAssociations:add']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v2beta1.accounts>['creatives']
          >['dealAssociations:add']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2beta1.accounts>['creatives']
          >['dealAssociations:add']['post']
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
                ReturnType<typeof client.v2beta1.accounts>['creatives']
              >['dealAssociations:add']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2beta1.accounts>['creatives']
              >['dealAssociations:add']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .creatives(params2)
          ['dealAssociations:add'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemoveKey() {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/creatives/{creativeId}/dealAssociations:remove',
    'POST',
  ] as const
}

export function usePostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations:remove']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2beta1.accounts>['creatives']
            >['dealAssociations:remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v2beta1.accounts>['creatives']
          >['dealAssociations:remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2beta1.accounts>['creatives']
          >['dealAssociations:remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2beta1.accounts>['creatives']
            >['dealAssociations:remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v2beta1.accounts>['creatives']
          >['dealAssociations:remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2beta1.accounts>['creatives']
          >['dealAssociations:remove']['post']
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
                ReturnType<typeof client.v2beta1.accounts>['creatives']
              >['dealAssociations:remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2beta1.accounts>['creatives']
              >['dealAssociations:remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .creatives(params2)
          ['dealAssociations:remove'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2beta1AccountsAccountIdFinalizedProposalsKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/finalizedProposals', params, keyArgs] as const
}

export function useGetV2beta1AccountsAccountIdFinalizedProposals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdFinalizedProposalsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .finalizedProposals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdFinalizedProposals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdFinalizedProposalsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .finalizedProposals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1AccountsAccountIdProductsKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/products', params, keyArgs] as const
}

export function useGetV2beta1AccountsAccountIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1.accounts(params).products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1.accounts(params).products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1AccountsAccountIdProductsProductIdKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']>[0],
) {
  return ['v2beta1', '/v2beta1/accounts/{accountId}/products/{productId}', params, params2] as const
}

export function useGetV2beta1AccountsAccountIdProductsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdProductsProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .products(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdProductsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdProductsProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .products(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1AccountsAccountIdProposalsKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/proposals', params, keyArgs] as const
}

export function useGetV2beta1AccountsAccountIdProposals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdProposalsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1.accounts(params).proposals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdProposals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdProposalsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1.accounts(params).proposals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2beta1AccountsAccountIdProposalsKey() {
  return ['v2beta1', '/v2beta1/accounts/{accountId}/proposals', 'POST'] as const
}

export function usePostV2beta1AccountsAccountIdProposals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2beta1AccountsAccountIdProposalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .proposals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2beta1AccountsAccountIdProposalsProposalIdKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']>[0],
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/proposals/{proposalId}',
    params,
    params2,
  ] as const
}

export function useGetV2beta1AccountsAccountIdProposalsProposalId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdProposalsProposalIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .proposals(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdProposalsProposalId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdProposalsProposalIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .proposals(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2beta1AccountsAccountIdProposalsProposalIdKey() {
  return ['v2beta1', '/v2beta1/accounts/{accountId}/proposals/{proposalId}', 'PUT'] as const
}

export function usePutV2beta1AccountsAccountIdProposalsProposalId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2beta1AccountsAccountIdProposalsProposalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']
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
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .proposals(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2beta1AccountsAccountIdPublisherProfilesKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/publisherProfiles', params, keyArgs] as const
}

export function useGetV2beta1AccountsAccountIdPublisherProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdPublisherProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .publisherProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdPublisherProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdPublisherProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .publisherProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>[0],
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/publisherProfiles/{publisherProfileId}',
    params,
    params2,
  ] as const
}

export function useGetV2beta1AccountsAccountIdPublisherProfilesPublisherProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .publisherProfiles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1AccountsAccountIdPublisherProfilesPublisherProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1
          .accounts(params)
          .publisherProfiles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1FilterSetNameBidMetricsKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/bidMetrics', params, keyArgs] as const
}

export function useGetV2beta1FilterSetNameBidMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameBidMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).bidMetrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1FilterSetNameBidMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameBidMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).bidMetrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1FilterSetNameBidResponseErrorsKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/bidResponseErrors', params, keyArgs] as const
}

export function useGetV2beta1FilterSetNameBidResponseErrors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameBidResponseErrorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).bidResponseErrors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1FilterSetNameBidResponseErrors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameBidResponseErrorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).bidResponseErrors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1FilterSetNameBidResponsesWithoutBidsKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/bidResponsesWithoutBids', params, keyArgs] as const
}

export function useGetV2beta1FilterSetNameBidResponsesWithoutBids<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameBidResponsesWithoutBidsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v2beta1(params)
          .bidResponsesWithoutBids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1FilterSetNameBidResponsesWithoutBids<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameBidResponsesWithoutBidsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v2beta1(params)
          .bidResponsesWithoutBids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1FilterSetNameFilteredBidRequestsKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/filteredBidRequests', params, keyArgs] as const
}

export function useGetV2beta1FilterSetNameFilteredBidRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameFilteredBidRequestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).filteredBidRequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1FilterSetNameFilteredBidRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameFilteredBidRequestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).filteredBidRequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1FilterSetNameFilteredBidsKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/filteredBids', params, keyArgs] as const
}

export function useGetV2beta1FilterSetNameFilteredBids<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameFilteredBidsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).filteredBids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1FilterSetNameFilteredBids<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameFilteredBidsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).filteredBids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesKey(
  params: Parameters<typeof client.v2beta1>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/{filterSetName}/filteredBids/{creativeStatusId}/creatives',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreatives<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v2beta1(params)
          .filteredBids(params2)
          .creatives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreatives<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v2beta1(params)
          .filteredBids(params2)
          .creatives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsKey(
  params: Parameters<typeof client.v2beta1>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/{filterSetName}/filteredBids/{creativeStatusId}/details',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v2beta1(params)
          .filteredBids(params2)
          .details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v2beta1(params)
          .filteredBids(params2)
          .details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1FilterSetNameImpressionMetricsKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/impressionMetrics', params, keyArgs] as const
}

export function useGetV2beta1FilterSetNameImpressionMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameImpressionMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).impressionMetrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1FilterSetNameImpressionMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameImpressionMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).impressionMetrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1FilterSetNameLosingBidsKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['losingBids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/losingBids', params, keyArgs] as const
}

export function useGetV2beta1FilterSetNameLosingBids<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['losingBids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameLosingBidsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).losingBids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1FilterSetNameLosingBids<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['losingBids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameLosingBidsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).losingBids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1FilterSetNameNonBillableWinningBidsKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/nonBillableWinningBids', params, keyArgs] as const
}

export function useGetV2beta1FilterSetNameNonBillableWinningBids<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameNonBillableWinningBidsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v2beta1(params)
          .nonBillableWinningBids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1FilterSetNameNonBillableWinningBids<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1FilterSetNameNonBillableWinningBidsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v2beta1(params)
          .nonBillableWinningBids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta1NameKey(params: Parameters<typeof client.v2beta1>[0]) {
  return ['v2beta1', '/v2beta1/{name}', params] as const
}

export function useGetV2beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2beta1NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2beta1NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2beta1NameKey() {
  return ['v2beta1', '/v2beta1/{name}', 'DELETE'] as const
}

export function useDeleteV2beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2beta1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta1>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2beta1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2beta1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta1>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2beta1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta1>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta1(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2beta1OwnerNameFilterSetsKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{ownerName}/filterSets', params, keyArgs] as const
}

export function useGetV2beta1OwnerNameFilterSets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1OwnerNameFilterSetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).filterSets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta1OwnerNameFilterSets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta1OwnerNameFilterSetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta1(params).filterSets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2beta1OwnerNameFilterSetsKey() {
  return ['v2beta1', '/v2beta1/{ownerName}/filterSets', 'POST'] as const
}

export function usePostV2beta1OwnerNameFilterSets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2beta1OwnerNameFilterSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta1(params).filterSets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
