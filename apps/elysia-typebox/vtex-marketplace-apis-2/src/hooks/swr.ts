import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSuggestionsKey() {
  return ['suggestions'] as const
}

export function getGetSuggestionsKey(options: Parameters<typeof client.suggestions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggestions', '/suggestions', keyArgs] as const
}

export function useGetSuggestions<
  TError = Exclude<Awaited<ReturnType<typeof client.suggestions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.suggestions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.suggestions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuggestionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.suggestions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suggestions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuggestions<
  TError = Exclude<Awaited<ReturnType<typeof client.suggestions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.suggestions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.suggestions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuggestionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.suggestions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suggestions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSuggestionsConfigurationKey(
  options: Parameters<typeof client.suggestions.configuration.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggestions', '/suggestions/configuration', keyArgs] as const
}

export function useGetSuggestionsConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.suggestions.configuration.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.suggestions.configuration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.suggestions.configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuggestionsConfigurationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.suggestions.configuration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suggestions.configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuggestionsConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.suggestions.configuration.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.suggestions.configuration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.suggestions.configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuggestionsConfigurationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.suggestions.configuration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suggestions.configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSuggestionsConfigurationKey() {
  return ['suggestions', '/suggestions/configuration', 'PUT'] as const
}

export function usePutSuggestionsConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.suggestions.configuration.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.suggestions.configuration.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.suggestions.configuration.put>[0]
      options: Parameters<typeof client.suggestions.configuration.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSuggestionsConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.suggestions.configuration.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.suggestions.configuration.put>[0]
        options: Parameters<typeof client.suggestions.configuration.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.suggestions.configuration.put>[0]
            options: Parameters<typeof client.suggestions.configuration.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.suggestions.configuration.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSuggestionsConfigurationAutoapprovalToggleKey(
  options: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggestions', '/suggestions/configuration/autoapproval/toggle', keyArgs] as const
}

export function useGetSuggestionsConfigurationAutoapprovalToggle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuggestionsConfigurationAutoapprovalToggleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.suggestions.configuration.autoapproval.toggle.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuggestionsConfigurationAutoapprovalToggle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuggestionsConfigurationAutoapprovalToggleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.suggestions.configuration.autoapproval.toggle.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSuggestionsConfigurationAutoapprovalToggleKey() {
  return ['suggestions', '/suggestions/configuration/autoapproval/toggle', 'PUT'] as const
}

export function usePutSuggestionsConfigurationAutoapprovalToggle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.put>[0]
      options: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSuggestionsConfigurationAutoapprovalToggleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.put>[0]
        options: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.put>[0]
            options: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.suggestions.configuration.autoapproval.toggle.put(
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

export function getPutSuggestionsConfigurationAutoapprovalToggleSellerSellerIdKey() {
  return [
    'suggestions',
    '/suggestions/configuration/autoapproval/toggle/seller/{sellerId}',
    'PUT',
  ] as const
}

export function usePutSuggestionsConfigurationAutoapprovalToggleSellerSellerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.seller>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSuggestionsConfigurationAutoapprovalToggleSellerSellerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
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
              ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.suggestions.configuration.autoapproval.toggle
          .seller(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSuggestionsConfigurationSellerSellerIdKey(
  params: Parameters<typeof client.suggestions.configuration.seller>[0],
  options: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggestions', '/suggestions/configuration/seller/{sellerId}', params, keyArgs] as const
}

export function useGetSuggestionsConfigurationSellerSellerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions.configuration.seller>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuggestionsConfigurationSellerSellerIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suggestions.configuration
          .seller(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuggestionsConfigurationSellerSellerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions.configuration.seller>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuggestionsConfigurationSellerSellerIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suggestions.configuration
          .seller(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSuggestionsConfigurationSellerSellerIdKey() {
  return ['suggestions', '/suggestions/configuration/seller/{sellerId}', 'PUT'] as const
}

export function usePutSuggestionsConfigurationSellerSellerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions.configuration.seller>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['put']>[0]
        options: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSuggestionsConfigurationSellerSellerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['put']>[0]
        options: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['put']>[0]
            options: Parameters<
              ReturnType<typeof client.suggestions.configuration.seller>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.suggestions.configuration
          .seller(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSuggestionsMatchesActionActionNameKey() {
  return ['suggestions', '/suggestions/matches/action/{actionName}', 'PUT'] as const
}

export function usePutSuggestionsMatchesActionActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suggestions.matches.action>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions.matches.action>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suggestions.matches.action>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.suggestions.matches.action>['put']>[0]
        options: Parameters<ReturnType<typeof client.suggestions.matches.action>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSuggestionsMatchesActionActionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suggestions.matches.action>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.suggestions.matches.action>['put']>[0]
        options: Parameters<ReturnType<typeof client.suggestions.matches.action>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.suggestions.matches.action>['put']>[0]
            options: Parameters<ReturnType<typeof client.suggestions.matches.action>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.suggestions.matches
          .action(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSuggestionsSellerIdSellerSkuIdKey(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggestions', '/suggestions/{sellerId}/{sellerSkuId}', params, params2, keyArgs] as const
}

export function useGetSuggestionsSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuggestionsSellerIdSellerSkuIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suggestions(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuggestionsSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuggestionsSellerIdSellerSkuIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suggestions(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSuggestionsSellerIdSellerSkuIdKey() {
  return ['suggestions', '/suggestions/{sellerId}/{sellerSkuId}', 'PUT'] as const
}

export function usePutSuggestionsSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSuggestionsSellerIdSellerSkuIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['put']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.suggestions(params)(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSuggestionsSellerIdSellerSkuIdKey() {
  return ['suggestions', '/suggestions/{sellerId}/{sellerSkuId}', 'DELETE'] as const
}

export function useDeleteSuggestionsSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSuggestionsSellerIdSellerSkuIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .suggestions(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSuggestionsSellerIdSellerskuidVersionsKey(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'suggestions',
    '/suggestions/{sellerId}/{sellerskuid}/versions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSuggestionsSellerIdSellerskuidVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuggestionsSellerIdSellerskuidVersionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .suggestions(params)(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuggestionsSellerIdSellerskuidVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuggestionsSellerIdSellerskuidVersionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .suggestions(params)(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSuggestionsSellerIdSellerskuidVersionsVersionKey(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'suggestions',
    '/suggestions/{sellerId}/{sellerskuid}/versions/{version}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetSuggestionsSellerIdSellerskuidVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuggestionsSellerIdSellerskuidVersionsVersionKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .suggestions(params)(params2)
          .versions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuggestionsSellerIdSellerskuidVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuggestionsSellerIdSellerskuidVersionsVersionKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .suggestions(params)(params2)
          .versions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchidKey() {
  return [
    'suggestions',
    '/suggestions/{sellerId}/{sellerskuid}/versions/{version}/matches/{matchid}',
    'PUT',
  ] as const
}

export function usePutSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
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
            ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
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
            ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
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
                ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .suggestions(params)(params2)
          .versions(params3)
          .matches(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
