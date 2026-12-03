import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function get_20100401Key() {
  return ['2010-04-01'] as const
}

export function get20100401AccountsJsonQueryKey(
  options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2010-04-01', '/2010-04-01/Accounts.json', keyArgs] as const
}

export function get20100401AccountsJsonQueryOptions(
  options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['get']>[0],
) {
  return {
    queryKey: get20100401AccountsJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']['Accounts.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20100401AccountsJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']['Accounts.json'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts.json', 'POST'] as const
}

export function getPost20100401AccountsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2010-04-01']['Accounts.json']['post']>[0]
      options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']['Accounts.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2010-04-01']['Accounts.json']['post']>[0]
            options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAddressesJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Addresses.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAddressesJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20100401AccountsAccountSidAddressesJsonQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Addresses.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidAddressesJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidAddressesJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidAddressesJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['Addresses.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidAddressesJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Addresses.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidAddressesJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidAddressesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Addresses.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidAddressesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidAddressesJsonMutationOptions<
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

export function get20100401AccountsAccountSidApplicationsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Applications.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidApplicationsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidApplicationsJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Applications.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidApplicationsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidApplicationsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidApplicationsJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['Applications.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidApplicationsJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Applications.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidApplicationsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidApplicationsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Applications.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidApplicationsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidApplicationsJsonMutationOptions<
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

export function get20100401AccountsAccountSidAuthorizedConnectAppsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AuthorizedConnectApps.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAuthorizedConnectAppsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidAuthorizedConnectAppsJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['AuthorizedConnectApps.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidAuthorizedConnectAppsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidAuthorizedConnectAppsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidAuthorizedConnectAppsJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['AuthorizedConnectApps.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidAvailablePhoneNumbersJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['AvailablePhoneNumbers.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidAvailablePhoneNumbersJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidAvailablePhoneNumbersJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['AvailablePhoneNumbers.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['Local.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .AvailablePhoneNumbers(toValue(params2))
        ['Local.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Local.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['Local.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .AvailablePhoneNumbers(toValue(params2))
          ['Local.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['MachineToMachine.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .AvailablePhoneNumbers(toValue(params2))
        ['MachineToMachine.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['MachineToMachine.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['MachineToMachine.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .AvailablePhoneNumbers(toValue(params2))
          ['MachineToMachine.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['Mobile.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .AvailablePhoneNumbers(toValue(params2))
        ['Mobile.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Mobile.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['Mobile.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .AvailablePhoneNumbers(toValue(params2))
          ['Mobile.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['National.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .AvailablePhoneNumbers(toValue(params2))
        ['National.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['National.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['National.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .AvailablePhoneNumbers(toValue(params2))
          ['National.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['SharedCost.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .AvailablePhoneNumbers(toValue(params2))
        ['SharedCost.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['SharedCost.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['SharedCost.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .AvailablePhoneNumbers(toValue(params2))
          ['SharedCost.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['TollFree.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .AvailablePhoneNumbers(toValue(params2))
        ['TollFree.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['TollFree.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['TollFree.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .AvailablePhoneNumbers(toValue(params2))
          ['TollFree.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['Voip.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .AvailablePhoneNumbers(toValue(params2))
        ['Voip.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Voip.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['Voip.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .AvailablePhoneNumbers(toValue(params2))
          ['Voip.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidBalanceJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
) {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Balance.json', toValue(params)] as const
}

export function get20100401AccountsAccountSidBalanceJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20100401AccountsAccountSidBalanceJsonQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Balance.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidBalanceJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidBalanceJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20100401AccountsAccountSidBalanceJsonQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['Balance.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidCallsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidCallsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20100401AccountsAccountSidCallsJsonQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Calls.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidCallsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidCallsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidCallsJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['Calls.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidCallsJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Calls.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidCallsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidCallsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Calls.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidCallsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidCallsJsonMutationOptions<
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

export function get20100401AccountsAccountSidCallsCallSidEventsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>['Events.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Events.json',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidCallsCallSidEventsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>['Events.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidCallsCallSidEventsJsonQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Calls(toValue(params2))
        ['Events.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidCallsCallSidEventsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Events.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidCallsCallSidEventsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
      >['Events.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidCallsCallSidEventsJsonQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Calls(toValue(params2))
          ['Events.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidCallsCallSidNotificationsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidCallsCallSidNotificationsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
    >['Notifications.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidCallsCallSidNotificationsJsonQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Calls(toValue(params2))
        ['Notifications.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidCallsCallSidNotificationsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Notifications.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidCallsCallSidNotificationsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
      >['Notifications.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidCallsCallSidNotificationsJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Calls(toValue(params2))
          ['Notifications.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidCallsCallSidRecordingsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidCallsCallSidRecordingsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
    >['Recordings.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidCallsCallSidRecordingsJsonQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Calls(toValue(params2))
        ['Recordings.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidCallsCallSidRecordingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Recordings.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidCallsCallSidRecordingsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
      >['Recordings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidCallsCallSidRecordingsJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Calls(toValue(params2))
          ['Recordings.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidCallsCallSidRecordingsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Recordings.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidCallsCallSidRecordingsJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidCallsCallSidRecordingsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Calls(toValue(params2))
        ['Recordings.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidCallsCallSidRecordingsJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidConferencesJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Conferences.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidConferencesJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20100401AccountsAccountSidConferencesJsonQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Conferences.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidConferencesJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidConferencesJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidConferencesJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['Conferences.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
    >['Recordings.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Conferences(toValue(params2))
        ['Recordings.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidConferencesConferenceSidRecordingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Recordings.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
      >['Recordings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Conferences(toValue(params2))
          ['Recordings.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidConnectAppsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/ConnectApps.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidConnectAppsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20100401AccountsAccountSidConnectAppsJsonQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['ConnectApps.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidConnectAppsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidConnectAppsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidConnectAppsJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['ConnectApps.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
    >['DependentPhoneNumbers.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Addresses(toValue(params2))
        ['DependentPhoneNumbers.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
        >['DependentPhoneNumbers.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
      >['DependentPhoneNumbers.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Addresses(toValue(params2))
          ['DependentPhoneNumbers.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidIncomingPhoneNumbersJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['IncomingPhoneNumbers.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidIncomingPhoneNumbersJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidIncomingPhoneNumbersJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['IncomingPhoneNumbers.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidIncomingPhoneNumbersJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['IncomingPhoneNumbers.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidIncomingPhoneNumbersJsonMutationOptions<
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

export function get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
    >['AssignedAddOns.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .IncomingPhoneNumbers(toValue(params2))
        ['AssignedAddOns.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
      >['AssignedAddOns.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .IncomingPhoneNumbers(toValue(params2))
          ['AssignedAddOns.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{ResourceSid}/AssignedAddOns.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .IncomingPhoneNumbers(toValue(params2))
        ['AssignedAddOns.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
      >['AssignedAddOns']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
      >['AssignedAddOns']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
      >['AssignedAddOns']
    >['Extensions.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .IncomingPhoneNumbers(toValue(params2))
        .AssignedAddOns(toValue(params3))
        ['Extensions.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJson<
  TData = Extract<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
      >['AssignedAddOns']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns']
      >['Extensions.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .IncomingPhoneNumbers(toValue(params2))
          .AssignedAddOns(toValue(params3))
          ['Extensions.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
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
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['IncomingPhoneNumbers']['Local.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .IncomingPhoneNumbers['Local.json'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidIncomingPhoneNumbersLocalJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Local.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['IncomingPhoneNumbers']['Local.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .IncomingPhoneNumbers['Local.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Local.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .IncomingPhoneNumbers['Local.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonMutationOptions<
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

export function get20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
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
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['IncomingPhoneNumbers']['Mobile.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .IncomingPhoneNumbers['Mobile.json'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidIncomingPhoneNumbersMobileJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Mobile.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['IncomingPhoneNumbers']['Mobile.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .IncomingPhoneNumbers['Mobile.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Mobile.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .IncomingPhoneNumbers['Mobile.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonMutationOptions<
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

export function get20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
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
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['IncomingPhoneNumbers']['TollFree.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .IncomingPhoneNumbers['TollFree.json'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['TollFree.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['IncomingPhoneNumbers']['TollFree.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .IncomingPhoneNumbers['TollFree.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/TollFree.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .IncomingPhoneNumbers['TollFree.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonMutationOptions<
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

export function get20100401AccountsAccountSidKeysJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Keys.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidKeysJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20100401AccountsAccountSidKeysJsonQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Keys.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidKeysJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidKeysJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidKeysJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['Keys.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidKeysJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Keys.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidKeysJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidKeysJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Keys.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidKeysJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidKeysJsonMutationOptions<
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

export function get20100401AccountsAccountSidMessagesMessageSidMediaJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidMessagesMessageSidMediaJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
    >['Media.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidMessagesMessageSidMediaJsonQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Messages(toValue(params2))
        ['Media.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidMessagesMessageSidMediaJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
        >['Media.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidMessagesMessageSidMediaJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
      >['Media.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidMessagesMessageSidMediaJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Messages(toValue(params2))
          ['Media.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidQueuesQueueSidMembersJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidQueuesQueueSidMembersJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
    >['Members.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidQueuesQueueSidMembersJsonQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Queues(toValue(params2))
        ['Members.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidQueuesQueueSidMembersJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
        >['Members.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidQueuesQueueSidMembersJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
      >['Members.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidQueuesQueueSidMembersJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Queues(toValue(params2))
          ['Members.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidMessagesJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Messages.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidMessagesJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20100401AccountsAccountSidMessagesJsonQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Messages.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidMessagesJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidMessagesJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidMessagesJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['Messages.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidMessagesJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Messages.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidMessagesJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidMessagesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Messages.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidMessagesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidMessagesJsonMutationOptions<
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

export function getPost20100401AccountsAccountSidMessagesMessageSidFeedbackJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Messages/{MessageSid}/Feedback.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidMessagesMessageSidFeedbackJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidMessagesMessageSidFeedbackJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Messages(toValue(params2))
        ['Feedback.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidMessagesMessageSidFeedbackJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidSigningKeysJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SigningKeys.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSigningKeysJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20100401AccountsAccountSidSigningKeysJsonQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['SigningKeys.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidSigningKeysJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidSigningKeysJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidSigningKeysJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['SigningKeys.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSigningKeysJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/SigningKeys.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidSigningKeysJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidSigningKeysJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['SigningKeys.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidSigningKeysJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidSigningKeysJsonMutationOptions<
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

export function get20100401AccountsAccountSidNotificationsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Notifications.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidNotificationsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidNotificationsJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Notifications.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidNotificationsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidNotificationsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidNotificationsJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['Notifications.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidOutgoingCallerIdsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/OutgoingCallerIds.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidOutgoingCallerIdsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidOutgoingCallerIdsJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['OutgoingCallerIds.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidOutgoingCallerIdsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2010-04-01']['Accounts']
                >['OutgoingCallerIds.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2010-04-01']['Accounts']
                >['OutgoingCallerIds.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidOutgoingCallerIdsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidOutgoingCallerIdsJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['OutgoingCallerIds.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidOutgoingCallerIdsJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/OutgoingCallerIds.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidOutgoingCallerIdsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidOutgoingCallerIdsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['OutgoingCallerIds.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2010-04-01']['Accounts']
                >['OutgoingCallerIds.json']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidOutgoingCallerIdsJsonMutationOptions<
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

export function get20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
    >['Participants.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Conferences(toValue(params2))
        ['Participants.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidConferencesConferenceSidParticipantsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Participants.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
      >['Participants.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Conferences(toValue(params2))
          ['Participants.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Participants.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Conferences(toValue(params2))
        ['Participants.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidCallsCallSidPaymentsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Payments.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidCallsCallSidPaymentsJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidCallsCallSidPaymentsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Calls(toValue(params2))
        ['Payments.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidCallsCallSidPaymentsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidQueuesJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Queues.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidQueuesJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20100401AccountsAccountSidQueuesJsonQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Queues.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidQueuesJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidQueuesJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidQueuesJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['Queues.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidQueuesJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Queues.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidQueuesJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidQueuesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Queues.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidQueuesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidQueuesJsonMutationOptions<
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

export function getPost20100401AccountsAccountSidCallsCallSidTranscriptionsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Transcriptions.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidCallsCallSidTranscriptionsJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidCallsCallSidTranscriptionsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Calls(toValue(params2))
        ['Transcriptions.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidCallsCallSidTranscriptionsJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidRecordingsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Recordings.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidRecordingsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20100401AccountsAccountSidRecordingsJsonQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Recordings.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidRecordingsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidRecordingsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidRecordingsJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['Recordings.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
    >['AddOnResults.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Recordings(toValue(params2))
        ['AddOnResults.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Recordings(toValue(params2))
          ['AddOnResults.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >['Payloads.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Recordings(toValue(params2))
        .AddOnResults(toValue(params3))
        ['Payloads.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJson<
  TData = Extract<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults']
      >['Payloads.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Recordings(toValue(params2))
          .AddOnResults(toValue(params3))
          ['Payloads.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults']
      >['Payloads']
    >[0]
  >,
) {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Recordings/{ReferenceSid}/AddOnResults/{AddOnResultSid}/Payloads/{PayloadSid}/Data.json',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults']
      >['Payloads']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults']
      >['Payloads']
    >['Data.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Recordings(toValue(params2))
        .AddOnResults(toValue(params3))
        .Payloads(toValue(params4))
        ['Data.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJson<
  TData = Extract<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults']
      >['Payloads']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Recordings(toValue(params2))
          .AddOnResults(toValue(params3))
          .Payloads(toValue(params4))
          ['Data.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
    >['Transcriptions.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Recordings(toValue(params2))
        ['Transcriptions.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['Transcriptions.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['Transcriptions.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Recordings(toValue(params2))
          ['Transcriptions.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidSMSShortCodesJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SMS/ShortCodes.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSMSShortCodesJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidSMSShortCodesJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SMS['ShortCodes.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidSMSShortCodesJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2010-04-01']['Accounts']
                >['SMS']['ShortCodes.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2010-04-01']['Accounts']
                >['SMS']['ShortCodes.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidSMSShortCodesJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidSMSShortCodesJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .SMS['ShortCodes.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['Auth']['Calls']['CredentialListMappings.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP.Domains(toValue(params2))
        .Auth.Calls['CredentialListMappings.json'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['CredentialListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['Auth']['Calls']['CredentialListMappings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .SIP.Domains(toValue(params2))
          .Auth.Calls['CredentialListMappings.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/CredentialListMappings.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP.Domains(toValue(params2))
        .Auth.Calls['CredentialListMappings.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP.Domains(toValue(params2))
        .Auth.Calls['IpAccessControlListMappings.json'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .SIP.Domains(toValue(params2))
          .Auth.Calls['IpAccessControlListMappings.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/IpAccessControlListMappings.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP.Domains(toValue(params2))
        .Auth.Calls['IpAccessControlListMappings.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['Auth']['Registrations']['CredentialListMappings.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP.Domains(toValue(params2))
        .Auth.Registrations['CredentialListMappings.json'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Registrations']['CredentialListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['Auth']['Registrations']['CredentialListMappings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .SIP.Domains(toValue(params2))
          .Auth.Registrations['CredentialListMappings.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Registrations/CredentialListMappings.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP.Domains(toValue(params2))
        .Auth.Registrations['CredentialListMappings.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
    >['Credentials.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP.CredentialLists(toValue(params2))
        ['Credentials.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
        >['Credentials.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
      >['Credentials.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .SIP.CredentialLists(toValue(params2))
          ['Credentials.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{CredentialListSid}/Credentials.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP.CredentialLists(toValue(params2))
        ['Credentials.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidSIPCredentialListsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPCredentialListsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidSIPCredentialListsJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP['CredentialLists.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidSIPCredentialListsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidSIPCredentialListsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidSIPCredentialListsJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .SIP['CredentialLists.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPCredentialListsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPCredentialListsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidSIPCredentialListsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP['CredentialLists.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidSIPCredentialListsJsonMutationOptions<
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

export function get20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['CredentialListMappings.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP.Domains(toValue(params2))
        ['CredentialListMappings.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['CredentialListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['CredentialListMappings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .SIP.Domains(toValue(params2))
          ['CredentialListMappings.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/CredentialListMappings.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP.Domains(toValue(params2))
        ['CredentialListMappings.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidSIPDomainsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPDomainsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20100401AccountsAccountSidSIPDomainsJsonQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP['Domains.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidSIPDomainsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidSIPDomainsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidSIPDomainsJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .SIP['Domains.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPDomainsJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/SIP/Domains.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidSIPDomainsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidSIPDomainsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP['Domains.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidSIPDomainsJsonMutationOptions<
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

export function get20100401AccountsAccountSidSIPIpAccessControlListsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPIpAccessControlListsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidSIPIpAccessControlListsJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP['IpAccessControlLists.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidSIPIpAccessControlListsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['SIP']['IpAccessControlLists.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidSIPIpAccessControlListsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['SIP']['IpAccessControlLists.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidSIPIpAccessControlListsJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .SIP['IpAccessControlLists.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPIpAccessControlListsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPIpAccessControlListsJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidSIPIpAccessControlListsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP['IpAccessControlLists.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidSIPIpAccessControlListsJsonMutationOptions<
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

export function get20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['IpAccessControlListMappings.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP.Domains(toValue(params2))
        ['IpAccessControlListMappings.json'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['IpAccessControlListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof get20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['IpAccessControlListMappings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .SIP.Domains(toValue(params2))
          ['IpAccessControlListMappings.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/IpAccessControlListMappings.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP.Domains(toValue(params2))
        ['IpAccessControlListMappings.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
    >['IpAddresses.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP.IpAccessControlLists(toValue(params2))
        ['IpAddresses.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
        >['IpAddresses.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client)['2010-04-01']['Accounts']
                  >['SIP']['IpAccessControlLists']
                >['IpAddresses.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client)['2010-04-01']['Accounts']
                  >['SIP']['IpAccessControlLists']
                >['IpAddresses.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof get20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
      >['IpAddresses.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .SIP.IpAccessControlLists(toValue(params2))
          ['IpAddresses.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{IpAccessControlListSid}/IpAddresses.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .SIP.IpAccessControlLists(toValue(params2))
        ['IpAddresses.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client)['2010-04-01']['Accounts']
                  >['SIP']['IpAccessControlLists']
                >['IpAddresses.json']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidCallsCallSidSiprecJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Siprec.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidCallsCallSidSiprecJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidCallsCallSidSiprecJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Calls(toValue(params2))
        ['Siprec.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidCallsCallSidSiprecJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidCallsCallSidStreamsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Streams.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidCallsCallSidStreamsJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidCallsCallSidStreamsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Calls(toValue(params2))
        ['Streams.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidCallsCallSidStreamsJsonMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidTokensJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Tokens.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidTokensJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidTokensJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Tokens.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidTokensJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidTokensJsonMutationOptions<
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

export function get20100401AccountsAccountSidTranscriptionsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Transcriptions.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidTranscriptionsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidTranscriptionsJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        ['Transcriptions.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidTranscriptionsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidTranscriptionsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidTranscriptionsJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          ['Transcriptions.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidUsageRecordsJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Usage['Records.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidUsageRecordsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2010-04-01']['Accounts']
                >['Usage']['Records.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2010-04-01']['Accounts']
                >['Usage']['Records.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidUsageRecordsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidUsageRecordsJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Usage['Records.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsAllTimeJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['AllTime.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/AllTime.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsAllTimeJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['AllTime.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidUsageRecordsAllTimeJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Usage.Records['AllTime.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidUsageRecordsAllTimeJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['AllTime.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidUsageRecordsAllTimeJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['AllTime.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidUsageRecordsAllTimeJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Usage.Records['AllTime.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsDailyJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Daily.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/Daily.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsDailyJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Daily.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidUsageRecordsDailyJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Usage.Records['Daily.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidUsageRecordsDailyJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Daily.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidUsageRecordsDailyJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Daily.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidUsageRecordsDailyJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Usage.Records['Daily.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsLastMonthJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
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
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsLastMonthJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['Usage']['Records']['LastMonth.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidUsageRecordsLastMonthJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Usage.Records['LastMonth.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidUsageRecordsLastMonthJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['LastMonth.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidUsageRecordsLastMonthJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['LastMonth.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidUsageRecordsLastMonthJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Usage.Records['LastMonth.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsMonthlyJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Monthly.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/Monthly.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsMonthlyJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Monthly.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidUsageRecordsMonthlyJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Usage.Records['Monthly.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidUsageRecordsMonthlyJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Monthly.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidUsageRecordsMonthlyJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['Monthly.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidUsageRecordsMonthlyJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Usage.Records['Monthly.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsThisMonthJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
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
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsThisMonthJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['Usage']['Records']['ThisMonth.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidUsageRecordsThisMonthJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Usage.Records['ThisMonth.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidUsageRecordsThisMonthJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['ThisMonth.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidUsageRecordsThisMonthJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['ThisMonth.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidUsageRecordsThisMonthJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Usage.Records['ThisMonth.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsTodayJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Today.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/Today.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsTodayJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Today.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidUsageRecordsTodayJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Usage.Records['Today.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidUsageRecordsTodayJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Today.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidUsageRecordsTodayJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Today.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidUsageRecordsTodayJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Usage.Records['Today.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsYearlyJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Yearly.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/Yearly.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsYearlyJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Yearly.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidUsageRecordsYearlyJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Usage.Records['Yearly.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidUsageRecordsYearlyJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yearly.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidUsageRecordsYearlyJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['Yearly.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidUsageRecordsYearlyJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Usage.Records['Yearly.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsYesterdayJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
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
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsYesterdayJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['Usage']['Records']['Yesterday.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidUsageRecordsYesterdayJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Usage.Records['Yesterday.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidUsageRecordsYesterdayJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yesterday.json']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof get20100401AccountsAccountSidUsageRecordsYesterdayJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['Yesterday.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidUsageRecordsYesterdayJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Usage.Records['Yesterday.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageTriggersJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Triggers.json',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageTriggersJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20100401AccountsAccountSidUsageTriggersJsonQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Usage['Triggers.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20100401AccountsAccountSidUsageTriggersJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2010-04-01']['Accounts']
                >['Usage']['Triggers.json']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2010-04-01']['Accounts']
                >['Usage']['Triggers.json']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20100401AccountsAccountSidUsageTriggersJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20100401AccountsAccountSidUsageTriggersJsonQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2010-04-01']
          .Accounts(toValue(params))
          .Usage['Triggers.json'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidUsageTriggersJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Usage/Triggers.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidUsageTriggersJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidUsageTriggersJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Usage['Triggers.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2010-04-01']['Accounts']
                >['Usage']['Triggers.json']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsAccountSidUsageTriggersJsonMutationOptions<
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

export function getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessagesJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/UserDefinedMessages.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessagesJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessagesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Calls(toValue(params2))
        ['UserDefinedMessages.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessagesJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessageSubscriptionsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/UserDefinedMessageSubscriptions.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessageSubscriptionsJsonMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessageSubscriptionsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(toValue(params))
        .Calls(toValue(params2))
        ['UserDefinedMessageSubscriptions.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2010-04-01']['Accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessageSubscriptionsJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
