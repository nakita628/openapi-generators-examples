import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAddressesKey() {
  return ['addresses'] as const
}

export function getAutocompleteKey() {
  return ['autocomplete'] as const
}

export function getCleanseKey() {
  return ['cleanse'] as const
}

export function getEmailsKey() {
  return ['emails'] as const
}

export function getKeysKey() {
  return ['keys'] as const
}

export function getPhoneNumbersKey() {
  return ['phone_numbers'] as const
}

export function getPlacesKey() {
  return ['places'] as const
}

export function getPostcodesKey() {
  return ['postcodes'] as const
}

export function getUdprnKey() {
  return ['udprn'] as const
}

export function getUmprnKey() {
  return ['umprn'] as const
}

export function getGetAddressesKey(options: Parameters<typeof client.addresses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addresses', '/addresses', keyArgs] as const
}

export function useGetAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.addresses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAddressesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.addresses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAddressesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAutocompleteAddressesKey(
  options?: Parameters<typeof client.autocomplete.addresses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['autocomplete', '/autocomplete/addresses', keyArgs] as const
}

export function useGetAutocompleteAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.autocomplete.addresses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.autocomplete.addresses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.autocomplete.addresses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutocompleteAddressesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.autocomplete.addresses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.autocomplete.addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutocompleteAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.autocomplete.addresses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.autocomplete.addresses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.autocomplete.addresses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutocompleteAddressesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.autocomplete.addresses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.autocomplete.addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAutocompleteAddressesAddressGbrKey(
  params: Parameters<typeof client.autocomplete.addresses>[0],
  options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['autocomplete', '/autocomplete/addresses/{address}/gbr', params, keyArgs] as const
}

export function useGetAutocompleteAddressesAddressGbr<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.autocomplete.addresses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutocompleteAddressesAddressGbrKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.autocomplete.addresses(params).gbr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutocompleteAddressesAddressGbr<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.autocomplete.addresses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutocompleteAddressesAddressGbrKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.autocomplete.addresses(params).gbr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAutocompleteAddressesAddressUsaKey(
  params: Parameters<typeof client.autocomplete.addresses>[0],
  options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['autocomplete', '/autocomplete/addresses/{address}/usa', params, keyArgs] as const
}

export function useGetAutocompleteAddressesAddressUsa<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.autocomplete.addresses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutocompleteAddressesAddressUsaKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.autocomplete.addresses(params).usa.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutocompleteAddressesAddressUsa<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.autocomplete.addresses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutocompleteAddressesAddressUsaKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.autocomplete.addresses(params).usa.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCleanseAddressesKey() {
  return ['cleanse', '/cleanse/addresses', 'POST'] as const
}

export function usePostCleanseAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.cleanse.addresses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cleanse.addresses.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cleanse.addresses.post>[0]
      options?: Parameters<typeof client.cleanse.addresses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCleanseAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cleanse.addresses.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cleanse.addresses.post>[0]
        options?: Parameters<typeof client.cleanse.addresses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cleanse.addresses.post>[0]
            options?: Parameters<typeof client.cleanse.addresses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cleanse.addresses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmailsKey(options: Parameters<typeof client.emails.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emails', '/emails', keyArgs] as const
}

export function useGetEmails<
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.emails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.emails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmails<
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.emails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.emails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKeysKeyKey(params: Parameters<typeof client.keys>[0]) {
  return ['keys', '/keys/{key}', params] as const
}

export function useGetKeysKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKeysKeyKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKeysKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKeysKeyKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKeysKeyConfigsKey(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/configs', params, keyArgs] as const
}

export function useGetKeysKeyConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['configs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysKeyConfigsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).configs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKeysKeyConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['configs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysKeyConfigsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).configs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKeysKeyConfigsKey() {
  return ['keys', '/keys/{key}/configs', 'POST'] as const
}

export function usePostKeysKeyConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.keys>['configs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.keys>['configs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKeysKeyConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.keys>['configs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.keys>['configs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.keys>['configs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.keys>['configs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.keys(params).configs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKeysKeyConfigsConfigKey(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['configs']>[0],
) {
  return ['keys', '/keys/{key}/configs/{config}', params, params2] as const
}

export function useGetKeysKeyConfigsConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysKeyConfigsConfigKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).configs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKeysKeyConfigsConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysKeyConfigsConfigKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).configs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKeysKeyConfigsConfigKey() {
  return ['keys', '/keys/{key}/configs/{config}', 'POST'] as const
}

export function usePostKeysKeyConfigsConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['configs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKeysKeyConfigsConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .keys(params)
          .configs(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKeysKeyConfigsConfigKey() {
  return ['keys', '/keys/{key}/configs/{config}', 'DELETE'] as const
}

export function useDeleteKeysKeyConfigsConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['configs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKeysKeyConfigsConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .keys(params)
          .configs(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKeysKeyDetailsKey(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['details']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/details', params, keyArgs] as const
}

export function useGetKeysKeyDetails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysKeyDetailsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKeysKeyDetails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysKeyDetailsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKeysKeyLicenseesKey(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['licensees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/licensees', params, keyArgs] as const
}

export function useGetKeysKeyLicensees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['licensees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysKeyLicenseesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).licensees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKeysKeyLicensees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['licensees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysKeyLicenseesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).licensees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKeysKeyLicenseesKey() {
  return ['keys', '/keys/{key}/licensees', 'POST'] as const
}

export function usePostKeysKeyLicensees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.keys>['licensees']['post']>[0]
        options?: Parameters<ReturnType<typeof client.keys>['licensees']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKeysKeyLicenseesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.keys>['licensees']['post']>[0]
        options?: Parameters<ReturnType<typeof client.keys>['licensees']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.keys>['licensees']['post']>[0]
            options?: Parameters<ReturnType<typeof client.keys>['licensees']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.keys(params).licensees.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKeysKeyLicenseesLicenseeKey(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['licensees']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/licensees/{licensee}', params, params2, keyArgs] as const
}

export function useGetKeysKeyLicenseesLicensee<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['licensees']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysKeyLicenseesLicenseeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).licensees(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKeysKeyLicenseesLicensee<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['licensees']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysKeyLicenseesLicenseeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).licensees(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKeysKeyLicenseesLicenseeKey() {
  return ['keys', '/keys/{key}/licensees/{licensee}', 'PUT'] as const
}

export function usePutKeysKeyLicenseesLicensee<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['licensees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKeysKeyLicenseesLicenseeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .keys(params)
          .licensees(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKeysKeyLicenseesLicenseeKey() {
  return ['keys', '/keys/{key}/licensees/{licensee}', 'DELETE'] as const
}

export function useDeleteKeysKeyLicenseesLicensee<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['licensees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKeysKeyLicenseesLicenseeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .keys(params)
          .licensees(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKeysKeyLookupsKey(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['lookups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/lookups', params, keyArgs] as const
}

export function useGetKeysKeyLookups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['lookups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysKeyLookupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).lookups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKeysKeyLookups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['lookups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysKeyLookupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).lookups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKeysKeyUsageKey(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/usage', params, keyArgs] as const
}

export function useGetKeysKeyUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysKeyUsageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKeysKeyUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysKeyUsageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneNumbersKey(options: Parameters<typeof client.phone_numbers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers', keyArgs] as const
}

export function useGetPhoneNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.phone_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.phone_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPlacesKey(options: Parameters<typeof client.places.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['places', '/places', keyArgs] as const
}

export function useGetPlaces<
  TError = Exclude<Awaited<ReturnType<typeof client.places.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.places.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.places.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.places.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.places.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlaces<
  TError = Exclude<Awaited<ReturnType<typeof client.places.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.places.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.places.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.places.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.places.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPostcodesPostcodeKey(
  params: Parameters<typeof client.postcodes>[0],
  options?: Parameters<ReturnType<typeof client.postcodes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['postcodes', '/postcodes/{postcode}', params, keyArgs] as const
}

export function useGetPostcodesPostcode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.postcodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.postcodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostcodesPostcodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.postcodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPostcodesPostcode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.postcodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.postcodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostcodesPostcodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.postcodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUdprnUdprnKey(
  params: Parameters<typeof client.udprn>[0],
  options?: Parameters<ReturnType<typeof client.udprn>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['udprn', '/udprn/{udprn}', params, keyArgs] as const
}

export function useGetUdprnUdprn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.udprn>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.udprn>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUdprnUdprnKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.udprn(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUdprnUdprn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.udprn>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.udprn>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUdprnUdprnKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.udprn(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUmprnUmprnKey(
  params: Parameters<typeof client.umprn>[0],
  options?: Parameters<ReturnType<typeof client.umprn>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['umprn', '/umprn/{umprn}', params, keyArgs] as const
}

export function useGetUmprnUmprn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.umprn>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.umprn>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUmprnUmprnKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.umprn(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUmprnUmprn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.umprn>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.umprn>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUmprnUmprnKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.umprn(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
