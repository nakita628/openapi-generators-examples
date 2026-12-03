import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getGetV1DomainsKey(options?: Parameters<typeof client.v1.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/domains', keyArgs] as const
}

export function useGetV1Domains<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Domains<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1DomainsAgreementsKey(
  options: Parameters<typeof client.v1.domains.agreements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/domains/agreements', keyArgs] as const
}

export function useGetV1DomainsAgreements<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.agreements.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domains.agreements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.domains.agreements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainsAgreementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.domains.agreements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domains.agreements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DomainsAgreements<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.agreements.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domains.agreements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.domains.agreements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainsAgreementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.domains.agreements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domains.agreements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1DomainsAvailableKey(
  options: Parameters<typeof client.v1.domains.available.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/domains/available', keyArgs] as const
}

export function useGetV1DomainsAvailable<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.available.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domains.available.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.domains.available.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainsAvailableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.domains.available.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domains.available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DomainsAvailable<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.available.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domains.available.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.domains.available.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainsAvailableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.domains.available.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domains.available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DomainsAvailableKey() {
  return ['v1', '/v1/domains/available', 'POST'] as const
}

export function usePostV1DomainsAvailable<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.available.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domains.available.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.domains.available.post>[0]
      options?: Parameters<typeof client.v1.domains.available.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainsAvailableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.domains.available.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.domains.available.post>[0]
        options?: Parameters<typeof client.v1.domains.available.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.domains.available.post>[0]
            options?: Parameters<typeof client.v1.domains.available.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domains.available.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DomainsContactsValidateKey() {
  return ['v1', '/v1/domains/contacts/validate', 'POST'] as const
}

export function usePostV1DomainsContactsValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.domains.contacts.validate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.domains.contacts.validate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.domains.contacts.validate.post>[0]
      options?: Parameters<typeof client.v1.domains.contacts.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainsContactsValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.domains.contacts.validate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.domains.contacts.validate.post>[0]
        options?: Parameters<typeof client.v1.domains.contacts.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.domains.contacts.validate.post>[0]
            options?: Parameters<typeof client.v1.domains.contacts.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domains.contacts.validate.post(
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

export function getPostV1DomainsPurchaseKey() {
  return ['v1', '/v1/domains/purchase', 'POST'] as const
}

export function usePostV1DomainsPurchase<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.purchase.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domains.purchase.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.domains.purchase.post>[0]
      options?: Parameters<typeof client.v1.domains.purchase.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainsPurchaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.domains.purchase.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.domains.purchase.post>[0]
        options?: Parameters<typeof client.v1.domains.purchase.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.domains.purchase.post>[0]
            options?: Parameters<typeof client.v1.domains.purchase.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domains.purchase.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DomainsPurchaseSchemaTldKey(
  params: Parameters<typeof client.v1.domains.purchase.schema>[0],
) {
  return ['v1', '/v1/domains/purchase/schema/{tld}', params] as const
}

export function useGetV1DomainsPurchaseSchemaTld<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains.purchase.schema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains.purchase.schema>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains.purchase.schema>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.domains.purchase.schema>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainsPurchaseSchemaTldKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains.purchase.schema>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domains.purchase.schema(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DomainsPurchaseSchemaTld<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains.purchase.schema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains.purchase.schema>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains.purchase.schema>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.domains.purchase.schema>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainsPurchaseSchemaTldKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains.purchase.schema>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domains.purchase.schema(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DomainsPurchaseValidateKey() {
  return ['v1', '/v1/domains/purchase/validate', 'POST'] as const
}

export function usePostV1DomainsPurchaseValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.domains.purchase.validate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.domains.purchase.validate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.domains.purchase.validate.post>[0]
      options?: Parameters<typeof client.v1.domains.purchase.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainsPurchaseValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.domains.purchase.validate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.domains.purchase.validate.post>[0]
        options?: Parameters<typeof client.v1.domains.purchase.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.domains.purchase.validate.post>[0]
            options?: Parameters<typeof client.v1.domains.purchase.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domains.purchase.validate.post(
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

export function getGetV1DomainsSuggestKey(
  options?: Parameters<typeof client.v1.domains.suggest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/domains/suggest', keyArgs] as const
}

export function useGetV1DomainsSuggest<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.suggest.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domains.suggest.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.domains.suggest.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainsSuggestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.domains.suggest.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domains.suggest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DomainsSuggest<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.suggest.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domains.suggest.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.domains.suggest.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainsSuggestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.domains.suggest.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domains.suggest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1DomainsTldsKey() {
  return ['v1', '/v1/domains/tlds'] as const
}

export function useGetV1DomainsTlds<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.tlds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domains.tlds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.domains.tlds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1DomainsTldsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.domains.tlds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domains.tlds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DomainsTlds<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.tlds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domains.tlds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.domains.tlds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1DomainsTldsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.domains.tlds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domains.tlds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1DomainsDomainKey(params: Parameters<typeof client.v1.domains>[0]) {
  return ['v1', '/v1/domains/{domain}', params] as const
}

export function useGetV1DomainsDomain<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.domains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainsDomainKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DomainsDomain<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.domains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainsDomainKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1DomainsDomainKey() {
  return ['v1', '/v1/domains/{domain}', 'DELETE'] as const
}

export function useDeleteV1DomainsDomain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DomainsDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.domains>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domains(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1DomainsDomainKey() {
  return ['v1', '/v1/domains/{domain}', 'PATCH'] as const
}

export function usePatchV1DomainsDomain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1DomainsDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.domains>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.domains>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domains(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1DomainsDomainContactsKey() {
  return ['v1', '/v1/domains/{domain}/contacts', 'PATCH'] as const
}

export function usePatchV1DomainsDomainContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['contacts']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['contacts']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains>['contacts']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['contacts']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1DomainsDomainContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['contacts']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains>['contacts']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['contacts']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.domains>['contacts']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.domains>['contacts']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .domains(params)
          .contacts.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1DomainsDomainPrivacyKey() {
  return ['v1', '/v1/domains/{domain}/privacy', 'DELETE'] as const
}

export function useDeleteV1DomainsDomainPrivacy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['privacy']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['privacy']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.domains>['privacy']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['privacy']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DomainsDomainPrivacyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['privacy']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.domains>['privacy']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['privacy']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.domains>['privacy']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.domains>['privacy']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .domains(params)
          .privacy.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DomainsDomainPrivacyPurchaseKey() {
  return ['v1', '/v1/domains/{domain}/privacy/purchase', 'POST'] as const
}

export function usePostV1DomainsDomainPrivacyPurchase<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainsDomainPrivacyPurchaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .domains(params)
          .privacy.purchase.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1DomainsDomainRecordsKey() {
  return ['v1', '/v1/domains/{domain}/records', 'PUT'] as const
}

export function usePutV1DomainsDomainRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['records']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['records']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains>['records']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['records']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1DomainsDomainRecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['records']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains>['records']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['records']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.domains>['records']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.domains>['records']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domains(params).records.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1DomainsDomainRecordsKey() {
  return ['v1', '/v1/domains/{domain}/records', 'PATCH'] as const
}

export function usePatchV1DomainsDomainRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['records']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['records']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains>['records']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['records']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1DomainsDomainRecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['records']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains>['records']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['records']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.domains>['records']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.domains>['records']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domains(params).records.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1DomainsDomainRecordsTypeKey() {
  return ['v1', '/v1/domains/{domain}/records/{type}', 'PUT'] as const
}

export function usePutV1DomainsDomainRecordsType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1DomainsDomainRecordsTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .domains(params)
          .records(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DomainsDomainRecordsTypeNameKey(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/domains/{domain}/records/{type}/{name}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1DomainsDomainRecordsTypeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainsDomainRecordsTypeNameKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .domains(params)
          .records(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DomainsDomainRecordsTypeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainsDomainRecordsTypeNameKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .domains(params)
          .records(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1DomainsDomainRecordsTypeNameKey() {
  return ['v1', '/v1/domains/{domain}/records/{type}/{name}', 'PUT'] as const
}

export function usePutV1DomainsDomainRecordsTypeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1DomainsDomainRecordsTypeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']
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
              ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .domains(params)
          .records(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1DomainsDomainRecordsTypeNameKey() {
  return ['v1', '/v1/domains/{domain}/records/{type}/{name}', 'DELETE'] as const
}

export function useDeleteV1DomainsDomainRecordsTypeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DomainsDomainRecordsTypeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']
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
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .domains(params)
          .records(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DomainsDomainRenewKey() {
  return ['v1', '/v1/domains/{domain}/renew', 'POST'] as const
}

export function usePostV1DomainsDomainRenew<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['renew']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['renew']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains>['renew']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['renew']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainsDomainRenewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['renew']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains>['renew']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['renew']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.domains>['renew']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.domains>['renew']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domains(params).renew.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DomainsDomainTransferKey() {
  return ['v1', '/v1/domains/{domain}/transfer', 'POST'] as const
}

export function usePostV1DomainsDomainTransfer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['transfer']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['transfer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains>['transfer']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['transfer']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainsDomainTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['transfer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains>['transfer']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains>['transfer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.domains>['transfer']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.domains>['transfer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domains(params).transfer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DomainsDomainVerifyRegistrantEmailKey() {
  return ['v1', '/v1/domains/{domain}/verifyRegistrantEmail', 'POST'] as const
}

export function usePostV1DomainsDomainVerifyRegistrantEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainsDomainVerifyRegistrantEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']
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
            body?: Parameters<
              ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .domains(params)
          .verifyRegistrantEmail.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CustomersCustomerIdDomainsForwardsFqdnKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customers/{customerId}/domains/forwards/{fqdn}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2CustomersCustomerIdDomainsForwardsFqdn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdDomainsForwardsFqdnKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .domains.forwards(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersCustomerIdDomainsForwardsFqdn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdDomainsForwardsFqdnKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .domains.forwards(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2CustomersCustomerIdDomainsForwardsFqdnKey() {
  return ['v2', '/v2/customers/{customerId}/domains/forwards/{fqdn}', 'PUT'] as const
}

export function usePutV2CustomersCustomerIdDomainsForwardsFqdn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2CustomersCustomerIdDomainsForwardsFqdnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']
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
              ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customers(params)
          .domains.forwards(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2CustomersCustomerIdDomainsForwardsFqdnKey() {
  return ['v2', '/v2/customers/{customerId}/domains/forwards/{fqdn}', 'POST'] as const
}

export function usePostV2CustomersCustomerIdDomainsForwardsFqdn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CustomersCustomerIdDomainsForwardsFqdnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']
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
              ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customers(params)
          .domains.forwards(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2CustomersCustomerIdDomainsForwardsFqdnKey() {
  return ['v2', '/v2/customers/{customerId}/domains/forwards/{fqdn}', 'DELETE'] as const
}

export function useDeleteV2CustomersCustomerIdDomainsForwardsFqdn<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2CustomersCustomerIdDomainsForwardsFqdnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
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
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customers(params)
          .domains.forwards(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CustomersCustomerIdDomainsNotificationsKey(
  params: Parameters<typeof client.v2.customers>[0],
) {
  return ['v2', '/v2/customers/{customerId}/domains/notifications', params] as const
}

export function useGetV2CustomersCustomerIdDomainsNotifications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.customers>['domains']['notifications']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdDomainsNotificationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .domains.notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersCustomerIdDomainsNotifications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.customers>['domains']['notifications']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdDomainsNotificationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .domains.notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomersCustomerIdDomainsNotificationsOptInKey(
  params: Parameters<typeof client.v2.customers>[0],
) {
  return ['v2', '/v2/customers/{customerId}/domains/notifications/optIn', params] as const
}

export function useGetV2CustomersCustomerIdDomainsNotificationsOptIn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdDomainsNotificationsOptInKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .domains.notifications.optIn.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersCustomerIdDomainsNotificationsOptIn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdDomainsNotificationsOptInKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .domains.notifications.optIn.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2CustomersCustomerIdDomainsNotificationsOptInKey() {
  return ['v2', '/v2/customers/{customerId}/domains/notifications/optIn', 'PUT'] as const
}

export function usePutV2CustomersCustomerIdDomainsNotificationsOptIn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2CustomersCustomerIdDomainsNotificationsOptInKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']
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
            body?: Parameters<
              ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customers(params)
          .domains.notifications.optIn.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CustomersCustomerIdDomainsNotificationsSchemasTypeKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
  >[0],
) {
  return [
    'v2',
    '/v2/customers/{customerId}/domains/notifications/schemas/{type}',
    params,
    params2,
  ] as const
}

export function useGetV2CustomersCustomerIdDomainsNotificationsSchemasType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdDomainsNotificationsSchemasTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .domains.notifications.schemas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersCustomerIdDomainsNotificationsSchemasType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdDomainsNotificationsSchemasTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .domains.notifications.schemas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledgeKey() {
  return [
    'v2',
    '/v2/customers/{customerId}/domains/notifications/{notificationId}/acknowledge',
    'POST',
  ] as const
}

export function usePostV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledge<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['domains']['notifications']
        >['acknowledge']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['notifications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.customers>['domains']['notifications']
            >['acknowledge']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.customers>['domains']['notifications']
          >['acknowledge']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.customers>['domains']['notifications']
          >['acknowledge']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.customers>['domains']['notifications']
            >['acknowledge']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.customers>['domains']['notifications']
          >['acknowledge']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.customers>['domains']['notifications']
          >['acknowledge']['post']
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
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.customers>['domains']['notifications']
              >['acknowledge']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.customers>['domains']['notifications']
              >['acknowledge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customers(params)
          .domains.notifications(params2)
          .acknowledge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CustomersCustomerIdDomainsDomainKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/{customerId}/domains/{domain}', params, params2, keyArgs] as const
}

export function useGetV2CustomersCustomerIdDomainsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdDomainsDomainKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .domains(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersCustomerIdDomainsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdDomainsDomainKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .domains(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomersCustomerIdDomainsDomainActionsKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
) {
  return ['v2', '/v2/customers/{customerId}/domains/{domain}/actions', params, params2] as const
}

export function useGetV2CustomersCustomerIdDomainsDomainActions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdDomainsDomainActionsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .domains(params2)
          .actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersCustomerIdDomainsDomainActions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdDomainsDomainActionsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .domains(params2)
          .actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomersCustomerIdDomainsDomainActionsTypeKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>[0],
) {
  return [
    'v2',
    '/v2/customers/{customerId}/domains/{domain}/actions/{type}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV2CustomersCustomerIdDomainsDomainActionsType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdDomainsDomainActionsTypeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .domains(params2)
          .actions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersCustomerIdDomainsDomainActionsType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdDomainsDomainActionsTypeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .domains(params2)
          .actions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2CustomersCustomerIdDomainsDomainActionsTypeKey() {
  return ['v2', '/v2/customers/{customerId}/domains/{domain}/actions/{type}', 'DELETE'] as const
}

export function useDeleteV2CustomersCustomerIdDomainsDomainActionsType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2CustomersCustomerIdDomainsDomainActionsTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
          >['delete']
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
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customers(params)
          .domains(params2)
          .actions(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2CustomersCustomerIdDomainsDomainRedeemKey() {
  return ['v2', '/v2/customers/{customerId}/domains/{domain}/redeem', 'POST'] as const
}

export function usePostV2CustomersCustomerIdDomainsDomainRedeem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CustomersCustomerIdDomainsDomainRedeemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']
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
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customers(params)
          .domains(params2)
          .redeem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2CustomersCustomerIdDomainsDomainTransferOutKey() {
  return ['v2', '/v2/customers/{customerId}/domains/{domain}/transferOut', 'POST'] as const
}

export function usePostV2CustomersCustomerIdDomainsDomainTransferOut<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CustomersCustomerIdDomainsDomainTransferOutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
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
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customers(params)
          .domains(params2)
          .transferOut.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DomainsMaintenancesKey(
  options?: Parameters<typeof client.v2.domains.maintenances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/domains/maintenances', keyArgs] as const
}

export function useGetV2DomainsMaintenances<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.domains.maintenances.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.domains.maintenances.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.domains.maintenances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DomainsMaintenancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.domains.maintenances.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.domains.maintenances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DomainsMaintenances<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.domains.maintenances.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.domains.maintenances.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.domains.maintenances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DomainsMaintenancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.domains.maintenances.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.domains.maintenances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DomainsMaintenancesMaintenanceIdKey(
  params: Parameters<typeof client.v2.domains.maintenances>[0],
) {
  return ['v2', '/v2/domains/maintenances/{maintenanceId}', params] as const
}

export function useGetV2DomainsMaintenancesMaintenanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domains.maintenances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domains.maintenances>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domains.maintenances>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.domains.maintenances>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DomainsMaintenancesMaintenanceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domains.maintenances>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.domains.maintenances(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DomainsMaintenancesMaintenanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domains.maintenances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domains.maintenances>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domains.maintenances>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.domains.maintenances>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DomainsMaintenancesMaintenanceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domains.maintenances>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.domains.maintenances(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
