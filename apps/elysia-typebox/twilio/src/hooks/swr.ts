import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_20100401Key() {
  return ['2010-04-01'] as const
}

export function getGet20100401AccountsJsonKey(
  options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2010-04-01', '/2010-04-01/Accounts.json', keyArgs] as const
}

export function useGet20100401AccountsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']['Accounts.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']['Accounts.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsJsonKey() {
  return ['2010-04-01', '/2010-04-01/Accounts.json', 'POST'] as const
}

export function usePost20100401AccountsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2010-04-01']['Accounts.json']['post']>[0]
      options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2010-04-01']['Accounts.json']['post']>[0]
        options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2010-04-01']['Accounts.json']['post']>[0]
            options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']['Accounts.json'].post(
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

export function getGet20100401AccountsAccountSidAddressesJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Addresses.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidAddressesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAddressesJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Addresses.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidAddressesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAddressesJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Addresses.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidAddressesJsonKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Addresses.json', 'POST'] as const
}

export function usePost20100401AccountsAccountSidAddressesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidAddressesJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Addresses.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidApplicationsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Applications.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidApplicationsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidApplicationsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Applications.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidApplicationsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidApplicationsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Applications.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidApplicationsJsonKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Applications.json', 'POST'] as const
}

export function usePost20100401AccountsAccountSidApplicationsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidApplicationsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Applications.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidAuthorizedConnectAppsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AuthorizedConnectApps.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidAuthorizedConnectAppsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['AuthorizedConnectApps.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAuthorizedConnectAppsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['AuthorizedConnectApps.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['AuthorizedConnectApps.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidAuthorizedConnectAppsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['AuthorizedConnectApps.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAuthorizedConnectAppsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['AuthorizedConnectApps.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['AuthorizedConnectApps.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidAvailablePhoneNumbersJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidAvailablePhoneNumbersJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['AvailablePhoneNumbers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['AvailablePhoneNumbers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['AvailablePhoneNumbers.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidAvailablePhoneNumbersJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['AvailablePhoneNumbers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['AvailablePhoneNumbers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['AvailablePhoneNumbers.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['Local.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/Local.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Local.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['Local.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['Local.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['Local.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .AvailablePhoneNumbers(params2)
          ['Local.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Local.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['Local.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['Local.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['Local.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .AvailablePhoneNumbers(params2)
          ['Local.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['MachineToMachine.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/MachineToMachine.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['MachineToMachine.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['MachineToMachine.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['MachineToMachine.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['MachineToMachine.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .AvailablePhoneNumbers(params2)
          ['MachineToMachine.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['MachineToMachine.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['MachineToMachine.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['MachineToMachine.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['MachineToMachine.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .AvailablePhoneNumbers(params2)
          ['MachineToMachine.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['Mobile.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/Mobile.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Mobile.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['Mobile.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['Mobile.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['Mobile.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .AvailablePhoneNumbers(params2)
          ['Mobile.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Mobile.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['Mobile.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['Mobile.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['Mobile.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .AvailablePhoneNumbers(params2)
          ['Mobile.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['National.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/National.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['National.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['National.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['National.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['National.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .AvailablePhoneNumbers(params2)
          ['National.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['National.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['National.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['National.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['National.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .AvailablePhoneNumbers(params2)
          ['National.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['SharedCost.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/SharedCost.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['SharedCost.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['SharedCost.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['SharedCost.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['SharedCost.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .AvailablePhoneNumbers(params2)
          ['SharedCost.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['SharedCost.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['SharedCost.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['SharedCost.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['SharedCost.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .AvailablePhoneNumbers(params2)
          ['SharedCost.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['TollFree.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/TollFree.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['TollFree.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['TollFree.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['TollFree.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['TollFree.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .AvailablePhoneNumbers(params2)
          ['TollFree.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['TollFree.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['TollFree.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['TollFree.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['TollFree.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .AvailablePhoneNumbers(params2)
          ['TollFree.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['Voip.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/Voip.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Voip.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['Voip.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['Voip.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['Voip.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .AvailablePhoneNumbers(params2)
          ['Voip.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Voip.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['Voip.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['Voip.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
            >['Voip.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .AvailablePhoneNumbers(params2)
          ['Voip.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidBalanceJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
) {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Balance.json', params] as const
}

export function useGet20100401AccountsAccountSidBalanceJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidBalanceJsonKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Balance.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidBalanceJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidBalanceJsonKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Balance.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidCallsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Calls.json', params, keyArgs] as const
}

export function useGet20100401AccountsAccountSidCallsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidCallsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Calls.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidCallsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidCallsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Calls.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidCallsJsonKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Calls.json', 'POST'] as const
}

export function usePost20100401AccountsAccountSidCallsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidCallsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Calls.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidCallsCallSidEventsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>['Events.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Events.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidCallsCallSidEventsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Events.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Events.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
      >['Events.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidCallsCallSidEventsJsonKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Events.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Calls(params2)
          ['Events.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidCallsCallSidEventsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Events.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Events.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
      >['Events.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidCallsCallSidEventsJsonKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Events.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Calls(params2)
          ['Events.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidCallsCallSidNotificationsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
    >['Notifications.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Notifications.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidCallsCallSidNotificationsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Notifications.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Notifications.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
      >['Notifications.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidCallsCallSidNotificationsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Notifications.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Calls(params2)
          ['Notifications.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidCallsCallSidNotificationsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Notifications.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Notifications.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
      >['Notifications.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidCallsCallSidNotificationsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Notifications.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Calls(params2)
          ['Notifications.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidCallsCallSidRecordingsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
    >['Recordings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Recordings.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidCallsCallSidRecordingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Recordings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Recordings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
      >['Recordings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidCallsCallSidRecordingsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Recordings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Calls(params2)
          ['Recordings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidCallsCallSidRecordingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Recordings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Recordings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
      >['Recordings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidCallsCallSidRecordingsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Recordings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Calls(params2)
          ['Recordings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidCallsCallSidRecordingsJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Recordings.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidCallsCallSidRecordingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Recordings.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Recordings.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Recordings.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Recordings.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidCallsCallSidRecordingsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Recordings.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Recordings.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Recordings.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Recordings.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Recordings.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Calls(params2)
          ['Recordings.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidConferencesJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Conferences.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidConferencesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidConferencesJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Conferences.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidConferencesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidConferencesJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Conferences.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
    >['Recordings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Recordings.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidConferencesConferenceSidRecordingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Recordings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
            >['Recordings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
      >['Recordings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
            >['Recordings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Conferences(params2)
          ['Recordings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidConferencesConferenceSidRecordingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Recordings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
            >['Recordings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
      >['Recordings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
            >['Recordings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Conferences(params2)
          ['Recordings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidConnectAppsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/ConnectApps.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidConnectAppsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidConnectAppsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['ConnectApps.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidConnectAppsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidConnectAppsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['ConnectApps.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
    >['DependentPhoneNumbers.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Addresses/{AddressSid}/DependentPhoneNumbers.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
        >['DependentPhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
            >['DependentPhoneNumbers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
      >['DependentPhoneNumbers.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
            >['DependentPhoneNumbers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Addresses(params2)
          ['DependentPhoneNumbers.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
        >['DependentPhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
            >['DependentPhoneNumbers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
      >['DependentPhoneNumbers.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
            >['DependentPhoneNumbers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Addresses(params2)
          ['DependentPhoneNumbers.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidIncomingPhoneNumbersJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidIncomingPhoneNumbersJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidIncomingPhoneNumbersJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['IncomingPhoneNumbers.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidIncomingPhoneNumbersJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidIncomingPhoneNumbersJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['IncomingPhoneNumbers.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidIncomingPhoneNumbersJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidIncomingPhoneNumbersJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['post']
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
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['IncomingPhoneNumbers.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
    >['AssignedAddOns.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{ResourceSid}/AssignedAddOns.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
            >['AssignedAddOns.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
      >['AssignedAddOns.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
            >['AssignedAddOns.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .IncomingPhoneNumbers(params2)
          ['AssignedAddOns.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
            >['AssignedAddOns.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
      >['AssignedAddOns.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
            >['AssignedAddOns.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .IncomingPhoneNumbers(params2)
          ['AssignedAddOns.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{ResourceSid}/AssignedAddOns.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
            >['AssignedAddOns.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
          >['AssignedAddOns.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
          >['AssignedAddOns.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPost20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
            >['AssignedAddOns.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
          >['AssignedAddOns.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
          >['AssignedAddOns.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
              >['AssignedAddOns.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
              >['AssignedAddOns.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .IncomingPhoneNumbers(params2)
          ['AssignedAddOns.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
    >['AssignedAddOns']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
      >['AssignedAddOns']
    >['Extensions.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{ResourceSid}/AssignedAddOns/{AssignedAddOnSid}/Extensions.json',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
          >['AssignedAddOns']
        >['Extensions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
    >['AssignedAddOns']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
              >['AssignedAddOns']
            >['Extensions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns']
      >['Extensions.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
              >['AssignedAddOns']
            >['Extensions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .IncomingPhoneNumbers(params2)
          .AssignedAddOns(params3)
          ['Extensions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
          >['AssignedAddOns']
        >['Extensions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
    >['AssignedAddOns']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
              >['AssignedAddOns']
            >['Extensions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns']
      >['Extensions.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
              >['AssignedAddOns']
            >['Extensions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .IncomingPhoneNumbers(params2)
          .AssignedAddOns(params3)
          ['Extensions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['IncomingPhoneNumbers']['Local.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Local.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidIncomingPhoneNumbersLocalJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Local.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Local.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['IncomingPhoneNumbers']['Local.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Local.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .IncomingPhoneNumbers['Local.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidIncomingPhoneNumbersLocalJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Local.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Local.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['IncomingPhoneNumbers']['Local.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Local.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .IncomingPhoneNumbers['Local.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Local.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidIncomingPhoneNumbersLocalJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Local.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Local.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['Local.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['Local.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Local.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['Local.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['Local.json']['post']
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
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers']['Local.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers']['Local.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .IncomingPhoneNumbers['Local.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['IncomingPhoneNumbers']['Mobile.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Mobile.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidIncomingPhoneNumbersMobileJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Mobile.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Mobile.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['IncomingPhoneNumbers']['Mobile.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Mobile.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .IncomingPhoneNumbers['Mobile.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidIncomingPhoneNumbersMobileJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Mobile.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Mobile.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['IncomingPhoneNumbers']['Mobile.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Mobile.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .IncomingPhoneNumbers['Mobile.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Mobile.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidIncomingPhoneNumbersMobileJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Mobile.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Mobile.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['Mobile.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['Mobile.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Mobile.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['Mobile.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['Mobile.json']['post']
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
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers']['Mobile.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers']['Mobile.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .IncomingPhoneNumbers['Mobile.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['IncomingPhoneNumbers']['TollFree.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/TollFree.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['TollFree.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['TollFree.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['IncomingPhoneNumbers']['TollFree.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['TollFree.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .IncomingPhoneNumbers['TollFree.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['TollFree.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['TollFree.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['IncomingPhoneNumbers']['TollFree.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['TollFree.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .IncomingPhoneNumbers['TollFree.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/TollFree.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['TollFree.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['TollFree.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['TollFree.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['TollFree.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['TollFree.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['TollFree.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['TollFree.json']['post']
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
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers']['TollFree.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers']['TollFree.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .IncomingPhoneNumbers['TollFree.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidKeysJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Keys.json', params, keyArgs] as const
}

export function useGet20100401AccountsAccountSidKeysJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidKeysJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Keys.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidKeysJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidKeysJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Keys.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidKeysJsonKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Keys.json', 'POST'] as const
}

export function usePost20100401AccountsAccountSidKeysJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidKeysJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Keys.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidMessagesMessageSidMediaJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
    >['Media.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Messages/{MessageSid}/Media.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidMessagesMessageSidMediaJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
        >['Media.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
            >['Media.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
      >['Media.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidMessagesMessageSidMediaJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
            >['Media.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Messages(params2)
          ['Media.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidMessagesMessageSidMediaJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
        >['Media.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
            >['Media.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
      >['Media.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidMessagesMessageSidMediaJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
            >['Media.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Messages(params2)
          ['Media.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidQueuesQueueSidMembersJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
    >['Members.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Queues/{QueueSid}/Members.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidQueuesQueueSidMembersJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
        >['Members.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
            >['Members.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
      >['Members.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidQueuesQueueSidMembersJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
            >['Members.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Queues(params2)
          ['Members.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidQueuesQueueSidMembersJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
        >['Members.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
            >['Members.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
      >['Members.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidQueuesQueueSidMembersJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
            >['Members.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Queues(params2)
          ['Members.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidMessagesJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Messages.json', params, keyArgs] as const
}

export function useGet20100401AccountsAccountSidMessagesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidMessagesJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Messages.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidMessagesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidMessagesJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Messages.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidMessagesJsonKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Messages.json', 'POST'] as const
}

export function usePost20100401AccountsAccountSidMessagesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidMessagesJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Messages.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidMessagesMessageSidFeedbackJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Messages/{MessageSid}/Feedback.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidMessagesMessageSidFeedbackJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
        >['Feedback.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
            >['Feedback.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
          >['Feedback.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
          >['Feedback.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidMessagesMessageSidFeedbackJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
            >['Feedback.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
          >['Feedback.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
          >['Feedback.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
              >['Feedback.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
              >['Feedback.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Messages(params2)
          ['Feedback.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidSigningKeysJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SigningKeys.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidSigningKeysJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSigningKeysJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['SigningKeys.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidSigningKeysJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSigningKeysJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['SigningKeys.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidSigningKeysJsonKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/SigningKeys.json', 'POST'] as const
}

export function usePost20100401AccountsAccountSidSigningKeysJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidSigningKeysJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['SigningKeys.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidNotificationsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Notifications.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidNotificationsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidNotificationsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Notifications.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidNotificationsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidNotificationsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Notifications.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidOutgoingCallerIdsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/OutgoingCallerIds.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidOutgoingCallerIdsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidOutgoingCallerIdsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['OutgoingCallerIds.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidOutgoingCallerIdsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidOutgoingCallerIdsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['OutgoingCallerIds.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidOutgoingCallerIdsJsonKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/OutgoingCallerIds.json', 'POST'] as const
}

export function usePost20100401AccountsAccountSidOutgoingCallerIdsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidOutgoingCallerIdsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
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
                (typeof client)['2010-04-01']['Accounts']
              >['OutgoingCallerIds.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['OutgoingCallerIds.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['OutgoingCallerIds.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
    >['Participants.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Participants.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidConferencesConferenceSidParticipantsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Participants.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
            >['Participants.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
      >['Participants.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
            >['Participants.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Conferences(params2)
          ['Participants.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidConferencesConferenceSidParticipantsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Participants.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
            >['Participants.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
      >['Participants.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
            >['Participants.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Conferences(params2)
          ['Participants.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Participants.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidConferencesConferenceSidParticipantsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Participants.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
            >['Participants.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
          >['Participants.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
          >['Participants.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPost20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
            >['Participants.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
          >['Participants.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
          >['Participants.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
              >['Participants.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
              >['Participants.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Conferences(params2)
          ['Participants.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidCallsCallSidPaymentsJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Payments.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidCallsCallSidPaymentsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Payments.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Payments.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Payments.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Payments.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidCallsCallSidPaymentsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Payments.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Payments.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Payments.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Payments.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Payments.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Calls(params2)
          ['Payments.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidQueuesJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Queues.json', params, keyArgs] as const
}

export function useGet20100401AccountsAccountSidQueuesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidQueuesJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Queues.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidQueuesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidQueuesJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Queues.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidQueuesJsonKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Queues.json', 'POST'] as const
}

export function usePost20100401AccountsAccountSidQueuesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidQueuesJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Queues.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidCallsCallSidTranscriptionsJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Transcriptions.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidCallsCallSidTranscriptionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Transcriptions.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Transcriptions.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Transcriptions.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Transcriptions.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidCallsCallSidTranscriptionsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Transcriptions.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Transcriptions.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Transcriptions.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Transcriptions.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Transcriptions.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Calls(params2)
          ['Transcriptions.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidRecordingsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Recordings.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidRecordingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidRecordingsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Recordings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidRecordingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidRecordingsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Recordings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
    >['AddOnResults.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Recordings/{ReferenceSid}/AddOnResults.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['AddOnResults.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['AddOnResults.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Recordings(params2)
          ['AddOnResults.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['AddOnResults.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['AddOnResults.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Recordings(params2)
          ['AddOnResults.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>['AddOnResults']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >['Payloads.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Recordings/{ReferenceSid}/AddOnResults/{AddOnResultSid}/Payloads.json',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
          >['AddOnResults']
        >['Payloads.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>['AddOnResults']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
              >['AddOnResults']
            >['Payloads.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults']
      >['Payloads.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
              >['AddOnResults']
            >['Payloads.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Recordings(params2)
          .AddOnResults(params3)
          ['Payloads.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
          >['AddOnResults']
        >['Payloads.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>['AddOnResults']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
              >['AddOnResults']
            >['Payloads.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults']
      >['Payloads.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
              >['AddOnResults']
            >['Payloads.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Recordings(params2)
          .AddOnResults(params3)
          ['Payloads.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>['AddOnResults']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >['Payloads']
  >[0],
) {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Recordings/{ReferenceSid}/AddOnResults/{AddOnResultSid}/Payloads/{PayloadSid}/Data.json',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGet20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['AddOnResults']
          >['Payloads']
        >['Data.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>['AddOnResults']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >['Payloads']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
                >['AddOnResults']
              >['Payloads']
            >['Data.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
          >['AddOnResults']
        >['Payloads']
      >['Data.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
                >['AddOnResults']
              >['Payloads']
            >['Data.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Recordings(params2)
          .AddOnResults(params3)
          .Payloads(params4)
          ['Data.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['AddOnResults']
          >['Payloads']
        >['Data.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>['AddOnResults']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >['Payloads']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
                >['AddOnResults']
              >['Payloads']
            >['Data.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
          >['AddOnResults']
        >['Payloads']
      >['Data.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
                >['AddOnResults']
              >['Payloads']
            >['Data.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Recordings(params2)
          .AddOnResults(params3)
          .Payloads(params4)
          ['Data.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
    >['Transcriptions.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Recordings/{RecordingSid}/Transcriptions.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['Transcriptions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['Transcriptions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['Transcriptions.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['Transcriptions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Recordings(params2)
          ['Transcriptions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['Transcriptions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['Transcriptions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['Transcriptions.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['Transcriptions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Recordings(params2)
          ['Transcriptions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidSMSShortCodesJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SMS/ShortCodes.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidSMSShortCodesJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSMSShortCodesJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SMS['ShortCodes.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidSMSShortCodesJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSMSShortCodesJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SMS['ShortCodes.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['Auth']['Calls']['CredentialListMappings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/CredentialListMappings.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['CredentialListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['CredentialListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['Auth']['Calls']['CredentialListMappings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['CredentialListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.Domains(params2)
          .Auth.Calls['CredentialListMappings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['CredentialListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['CredentialListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['Auth']['Calls']['CredentialListMappings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['CredentialListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.Domains(params2)
          .Auth.Calls['CredentialListMappings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/CredentialListMappings.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['CredentialListMappings.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['CredentialListMappings.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Calls']['CredentialListMappings.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Calls']['CredentialListMappings.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['CredentialListMappings.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Calls']['CredentialListMappings.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Calls']['CredentialListMappings.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['Auth']['Calls']['CredentialListMappings.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['Auth']['Calls']['CredentialListMappings.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.Domains(params2)
          .Auth.Calls['CredentialListMappings.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/IpAccessControlListMappings.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.Domains(params2)
          .Auth.Calls['IpAccessControlListMappings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.Domains(params2)
          .Auth.Calls['IpAccessControlListMappings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/IpAccessControlListMappings.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.Domains(params2)
          .Auth.Calls['IpAccessControlListMappings.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['Auth']['Registrations']['CredentialListMappings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Registrations/CredentialListMappings.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Registrations']['CredentialListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Registrations']['CredentialListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['Auth']['Registrations']['CredentialListMappings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Registrations']['CredentialListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.Domains(params2)
          .Auth.Registrations['CredentialListMappings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Registrations']['CredentialListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Registrations']['CredentialListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['Auth']['Registrations']['CredentialListMappings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Registrations']['CredentialListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.Domains(params2)
          .Auth.Registrations['CredentialListMappings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Registrations/CredentialListMappings.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Registrations']['CredentialListMappings.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Registrations']['CredentialListMappings.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Registrations']['CredentialListMappings.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Registrations']['CredentialListMappings.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Registrations']['CredentialListMappings.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Registrations']['CredentialListMappings.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Registrations']['CredentialListMappings.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['Auth']['Registrations']['CredentialListMappings.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['Auth']['Registrations']['CredentialListMappings.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.Domains(params2)
          .Auth.Registrations['CredentialListMappings.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
    >['Credentials.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{CredentialListSid}/Credentials.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
        >['Credentials.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
            >['Credentials.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
      >['Credentials.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
            >['Credentials.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.CredentialLists(params2)
          ['Credentials.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
        >['Credentials.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
            >['Credentials.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
      >['Credentials.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
            >['Credentials.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.CredentialLists(params2)
          ['Credentials.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{CredentialListSid}/Credentials.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
        >['Credentials.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
            >['Credentials.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
          >['Credentials.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
          >['Credentials.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPost20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
            >['Credentials.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
          >['Credentials.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
          >['Credentials.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
              >['Credentials.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
              >['Credentials.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.CredentialLists(params2)
          ['Credentials.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidSIPCredentialListsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidSIPCredentialListsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['CredentialLists.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPCredentialListsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['CredentialLists.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP['CredentialLists.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidSIPCredentialListsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['CredentialLists.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPCredentialListsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['CredentialLists.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP['CredentialLists.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidSIPCredentialListsJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidSIPCredentialListsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['CredentialLists.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['SIP']['CredentialLists.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['SIP']['CredentialLists.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidSIPCredentialListsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['CredentialLists.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['SIP']['CredentialLists.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['SIP']['CredentialLists.json']['post']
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
                (typeof client)['2010-04-01']['Accounts']
              >['SIP']['CredentialLists.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['SIP']['CredentialLists.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP['CredentialLists.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['CredentialListMappings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/CredentialListMappings.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['CredentialListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['CredentialListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['CredentialListMappings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['CredentialListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.Domains(params2)
          ['CredentialListMappings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['CredentialListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['CredentialListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['CredentialListMappings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['CredentialListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.Domains(params2)
          ['CredentialListMappings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/CredentialListMappings.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['CredentialListMappings.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['CredentialListMappings.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['CredentialListMappings.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['CredentialListMappings.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPost20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['CredentialListMappings.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['CredentialListMappings.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['CredentialListMappings.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['CredentialListMappings.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['CredentialListMappings.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.Domains(params2)
          ['CredentialListMappings.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidSIPDomainsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidSIPDomainsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPDomainsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP['Domains.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidSIPDomainsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPDomainsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP['Domains.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidSIPDomainsJsonKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/SIP/Domains.json', 'POST'] as const
}

export function usePost20100401AccountsAccountSidSIPDomainsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidSIPDomainsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP['Domains.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidSIPIpAccessControlListsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidSIPIpAccessControlListsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['SIP']['IpAccessControlLists.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['IpAccessControlLists.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['SIP']['IpAccessControlLists.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPIpAccessControlListsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['IpAccessControlLists.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP['IpAccessControlLists.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidSIPIpAccessControlListsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['SIP']['IpAccessControlLists.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['IpAccessControlLists.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['SIP']['IpAccessControlLists.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPIpAccessControlListsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['IpAccessControlLists.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP['IpAccessControlLists.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidSIPIpAccessControlListsJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidSIPIpAccessControlListsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['SIP']['IpAccessControlLists.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['IpAccessControlLists.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['SIP']['IpAccessControlLists.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['SIP']['IpAccessControlLists.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidSIPIpAccessControlListsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['IpAccessControlLists.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['SIP']['IpAccessControlLists.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['SIP']['IpAccessControlLists.json']['post']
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
                (typeof client)['2010-04-01']['Accounts']
              >['SIP']['IpAccessControlLists.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['SIP']['IpAccessControlLists.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP['IpAccessControlLists.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['IpAccessControlListMappings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/IpAccessControlListMappings.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['IpAccessControlListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['IpAccessControlListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['IpAccessControlListMappings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['IpAccessControlListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.Domains(params2)
          ['IpAccessControlListMappings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['IpAccessControlListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['IpAccessControlListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['IpAccessControlListMappings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['IpAccessControlListMappings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.Domains(params2)
          ['IpAccessControlListMappings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/IpAccessControlListMappings.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['IpAccessControlListMappings.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['IpAccessControlListMappings.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['IpAccessControlListMappings.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['IpAccessControlListMappings.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPost20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['IpAccessControlListMappings.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['IpAccessControlListMappings.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['IpAccessControlListMappings.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['IpAccessControlListMappings.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['IpAccessControlListMappings.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.Domains(params2)
          ['IpAccessControlListMappings.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
    >['IpAddresses.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{IpAccessControlListSid}/IpAddresses.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
        >['IpAddresses.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
            >['IpAddresses.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
      >['IpAddresses.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
            >['IpAddresses.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.IpAccessControlLists(params2)
          ['IpAddresses.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
        >['IpAddresses.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
            >['IpAddresses.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
      >['IpAddresses.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonKey(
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
            >['IpAddresses.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.IpAccessControlLists(params2)
          ['IpAddresses.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{IpAccessControlListSid}/IpAddresses.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
        >['IpAddresses.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
            >['IpAddresses.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
          >['IpAddresses.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
          >['IpAddresses.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPost20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
            >['IpAddresses.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
          >['IpAddresses.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
          >['IpAddresses.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
              >['IpAddresses.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
              >['IpAddresses.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .SIP.IpAccessControlLists(params2)
          ['IpAddresses.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidCallsCallSidSiprecJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Siprec.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidCallsCallSidSiprecJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Siprec.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Siprec.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Siprec.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Siprec.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidCallsCallSidSiprecJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Siprec.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Siprec.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Siprec.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Siprec.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Siprec.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Calls(params2)
          ['Siprec.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidCallsCallSidStreamsJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Streams.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidCallsCallSidStreamsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Streams.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Streams.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Streams.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Streams.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidCallsCallSidStreamsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Streams.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Streams.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Streams.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Streams.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Streams.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Calls(params2)
          ['Streams.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidTokensJsonKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Tokens.json', 'POST'] as const
}

export function usePost20100401AccountsAccountSidTokensJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidTokensJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']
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
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Tokens.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidTranscriptionsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Transcriptions.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidTranscriptionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidTranscriptionsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Transcriptions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidTranscriptionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidTranscriptionsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          ['Transcriptions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidUsageRecordsJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidUsageRecordsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage['Records.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidUsageRecordsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage['Records.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidUsageRecordsAllTimeJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['AllTime.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/AllTime.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidUsageRecordsAllTimeJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['AllTime.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['AllTime.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['AllTime.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsAllTimeJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['AllTime.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['AllTime.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidUsageRecordsAllTimeJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['AllTime.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['AllTime.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['AllTime.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsAllTimeJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['AllTime.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['AllTime.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidUsageRecordsDailyJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Daily.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/Daily.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidUsageRecordsDailyJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Daily.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Daily.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Daily.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsDailyJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Daily.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['Daily.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidUsageRecordsDailyJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Daily.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Daily.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Daily.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsDailyJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Daily.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['Daily.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidUsageRecordsLastMonthJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['Usage']['Records']['LastMonth.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/LastMonth.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidUsageRecordsLastMonthJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['LastMonth.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['LastMonth.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['LastMonth.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsLastMonthJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['LastMonth.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['LastMonth.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidUsageRecordsLastMonthJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['LastMonth.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['LastMonth.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['LastMonth.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsLastMonthJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['LastMonth.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['LastMonth.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidUsageRecordsMonthlyJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Monthly.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/Monthly.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidUsageRecordsMonthlyJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Monthly.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Monthly.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['Monthly.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsMonthlyJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Monthly.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['Monthly.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidUsageRecordsMonthlyJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Monthly.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Monthly.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['Monthly.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsMonthlyJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Monthly.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['Monthly.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidUsageRecordsThisMonthJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['Usage']['Records']['ThisMonth.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/ThisMonth.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidUsageRecordsThisMonthJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['ThisMonth.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['ThisMonth.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['ThisMonth.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsThisMonthJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['ThisMonth.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['ThisMonth.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidUsageRecordsThisMonthJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['ThisMonth.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['ThisMonth.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['ThisMonth.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsThisMonthJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['ThisMonth.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['ThisMonth.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidUsageRecordsTodayJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Today.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/Today.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidUsageRecordsTodayJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Today.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Today.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Today.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsTodayJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Today.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['Today.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidUsageRecordsTodayJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Today.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Today.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Today.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsTodayJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Today.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['Today.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidUsageRecordsYearlyJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Yearly.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/Yearly.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidUsageRecordsYearlyJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yearly.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Yearly.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['Yearly.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsYearlyJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Yearly.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['Yearly.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidUsageRecordsYearlyJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yearly.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Yearly.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['Yearly.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsYearlyJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Yearly.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['Yearly.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidUsageRecordsYesterdayJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['Usage']['Records']['Yesterday.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/Yesterday.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidUsageRecordsYesterdayJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yesterday.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Yesterday.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['Yesterday.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsYesterdayJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Yesterday.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['Yesterday.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidUsageRecordsYesterdayJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yesterday.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Yesterday.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['Yesterday.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageRecordsYesterdayJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['Usage']['Records']['Yesterday.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage.Records['Yesterday.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20100401AccountsAccountSidUsageTriggersJsonKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Triggers.json',
    params,
    keyArgs,
  ] as const
}

export function useGet20100401AccountsAccountSidUsageTriggersJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageTriggersJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage['Triggers.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20100401AccountsAccountSidUsageTriggersJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20100401AccountsAccountSidUsageTriggersJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage['Triggers.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidUsageTriggersJsonKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Usage/Triggers.json', 'POST'] as const
}

export function usePost20100401AccountsAccountSidUsageTriggersJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20100401AccountsAccountSidUsageTriggersJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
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
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Triggers.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Triggers.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Usage['Triggers.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessagesJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/UserDefinedMessages.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidCallsCallSidUserDefinedMessagesJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['UserDefinedMessages.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['UserDefinedMessages.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['UserDefinedMessages.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['UserDefinedMessages.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessagesJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['UserDefinedMessages.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['UserDefinedMessages.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['UserDefinedMessages.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['UserDefinedMessages.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['UserDefinedMessages.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Calls(params2)
          ['UserDefinedMessages.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessageSubscriptionsJsonKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/UserDefinedMessageSubscriptions.json',
    'POST',
  ] as const
}

export function usePost20100401AccountsAccountSidCallsCallSidUserDefinedMessageSubscriptionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['UserDefinedMessageSubscriptions.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['UserDefinedMessageSubscriptions.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['UserDefinedMessageSubscriptions.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['UserDefinedMessageSubscriptions.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessageSubscriptionsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['UserDefinedMessageSubscriptions.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['UserDefinedMessageSubscriptions.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['UserDefinedMessageSubscriptions.json']['post']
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
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['UserDefinedMessageSubscriptions.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['UserDefinedMessageSubscriptions.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(params)
          .Calls(params2)
          ['UserDefinedMessageSubscriptions.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
