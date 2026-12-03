import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getGetApiOembedKey(options?: Parameters<typeof client.api.oembed.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/oembed', keyArgs] as const
}

export function useGetApiOembed<
  TError = Exclude<Awaited<ReturnType<typeof client.api.oembed.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.oembed.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.oembed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOembedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.oembed.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oembed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOembed<
  TError = Exclude<Awaited<ReturnType<typeof client.api.oembed.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.oembed.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.oembed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOembedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.oembed.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oembed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiProofsKey(options?: Parameters<typeof client.api.proofs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/proofs', keyArgs] as const
}

export function useGetApiProofs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.proofs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.proofs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.proofs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProofsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.proofs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.proofs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiProofs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.proofs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.proofs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.proofs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProofsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.proofs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.proofs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsKey() {
  return ['api', '/api/v1/accounts', 'POST'] as const
}

export function usePostApiV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.accounts.post>[0]
      options?: Parameters<typeof client.api.v1.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.accounts.post>[0]
        options?: Parameters<typeof client.api.v1.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.accounts.post>[0]
            options?: Parameters<typeof client.api.v1.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsRelationshipsKey(
  options: Parameters<typeof client.api.v1.accounts.relationships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/relationships', keyArgs] as const
}

export function useGetApiV1AccountsRelationships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.accounts.relationships.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.accounts.relationships.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.accounts.relationships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsRelationshipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.accounts.relationships.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts.relationships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsRelationships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.accounts.relationships.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.accounts.relationships.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.accounts.relationships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsRelationshipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.accounts.relationships.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts.relationships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsSearchKey(
  options: Parameters<typeof client.api.v1.accounts.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/search', keyArgs] as const
}

export function useGetApiV1AccountsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.accounts.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.accounts.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.accounts.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.accounts.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.accounts.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.accounts.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.accounts.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.accounts.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1AccountsUpdateCredentialsKey() {
  return ['api', '/api/v1/accounts/update_credentials', 'PATCH'] as const
}

export function usePatchApiV1AccountsUpdateCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.accounts.update_credentials.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.accounts.update_credentials.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.accounts.update_credentials.patch>[0]
      options?: Parameters<typeof client.api.v1.accounts.update_credentials.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AccountsUpdateCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.accounts.update_credentials.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.accounts.update_credentials.patch>[0]
        options?: Parameters<typeof client.api.v1.accounts.update_credentials.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.accounts.update_credentials.patch>[0]
            options?: Parameters<typeof client.api.v1.accounts.update_credentials.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.accounts.update_credentials.patch(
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

export function getGetApiV1AccountsVerifyCredentialsKey() {
  return ['api', '/api/v1/accounts/verify_credentials'] as const
}

export function useGetApiV1AccountsVerifyCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.accounts.verify_credentials.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.accounts.verify_credentials.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.accounts.verify_credentials.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsVerifyCredentialsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.accounts.verify_credentials.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts.verify_credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsVerifyCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.accounts.verify_credentials.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.accounts.verify_credentials.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.accounts.verify_credentials.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsVerifyCredentialsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.accounts.verify_credentials.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts.verify_credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsIdKey(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return ['api', '/api/v1/accounts/{id}', params] as const
}

export function useGetApiV1AccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsIdBlockKey() {
  return ['api', '/api/v1/accounts/{id}/block', 'POST'] as const
}

export function usePostApiV1AccountsIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['block']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['block']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.accounts>['block']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['block']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsIdBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['block']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.accounts>['block']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['block']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.accounts>['block']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['block']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .block.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsIdFeaturedTagsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{id}/featured_tags', params] as const
}

export function useGetApiV1AccountsIdFeaturedTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsIdFeaturedTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .featured_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsIdFeaturedTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsIdFeaturedTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .featured_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsIdFollowKey() {
  return ['api', '/api/v1/accounts/{id}/follow', 'POST'] as const
}

export function usePostApiV1AccountsIdFollow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['follow']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['follow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['follow']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['follow']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsIdFollowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['follow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['follow']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['follow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['follow']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['follow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .follow.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsIdFollowersKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{id}/followers', params, keyArgs] as const
}

export function useGetApiV1AccountsIdFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['followers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsIdFollowersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsIdFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['followers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsIdFollowersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsIdFollowingKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['following']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{id}/following', params, keyArgs] as const
}

export function useGetApiV1AccountsIdFollowing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['following']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsIdFollowingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsIdFollowing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['following']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsIdFollowingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsIdIdentityProofsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{id}/identity_proofs', params] as const
}

export function useGetApiV1AccountsIdIdentityProofs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsIdIdentityProofsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .identity_proofs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsIdIdentityProofs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsIdIdentityProofsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .identity_proofs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsIdListsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{id}/lists', params] as const
}

export function useGetApiV1AccountsIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsIdListsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsIdListsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsIdMuteKey() {
  return ['api', '/api/v1/accounts/{id}/mute', 'POST'] as const
}

export function usePostApiV1AccountsIdMute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['mute']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['mute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['mute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['mute']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsIdMuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['mute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['mute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['mute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['mute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['mute']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .mute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsIdNoteKey() {
  return ['api', '/api/v1/accounts/{id}/note', 'POST'] as const
}

export function usePostApiV1AccountsIdNote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['note']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['note']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['note']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['note']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsIdNoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['note']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.accounts>['note']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['note']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.accounts>['note']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['note']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .note.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsIdPinKey() {
  return ['api', '/api/v1/accounts/{id}/pin', 'POST'] as const
}

export function usePostApiV1AccountsIdPin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['pin']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['pin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.accounts>['pin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['pin']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsIdPinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['pin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.accounts>['pin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['pin']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.accounts>['pin']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['pin']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.accounts(params).pin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AccountsIdStatusesKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{id}/statuses', params] as const
}

export function useGetApiV1AccountsIdStatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsIdStatusesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsIdStatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsIdStatusesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AccountsIdUnblockKey() {
  return ['api', '/api/v1/accounts/{id}/unblock', 'POST'] as const
}

export function usePostApiV1AccountsIdUnblock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsIdUnblockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .unblock.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsIdUnfollowKey() {
  return ['api', '/api/v1/accounts/{id}/unfollow', 'POST'] as const
}

export function usePostApiV1AccountsIdUnfollow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsIdUnfollowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .unfollow.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsIdUnmuteKey() {
  return ['api', '/api/v1/accounts/{id}/unmute', 'POST'] as const
}

export function usePostApiV1AccountsIdUnmute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsIdUnmuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .unmute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AccountsIdUnpinKey() {
  return ['api', '/api/v1/accounts/{id}/unpin', 'POST'] as const
}

export function usePostApiV1AccountsIdUnpin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AccountsIdUnpinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .accounts(params)
          .unpin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AdminAccountsKey(
  options?: Parameters<typeof client.api.v1.admin.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/admin/accounts', keyArgs] as const
}

export function useGetApiV1AdminAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.admin.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.admin.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.admin.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AdminAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.admin.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.admin.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AdminAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.admin.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.admin.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.admin.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AdminAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.admin.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.admin.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AdminAccountsIdKey(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
) {
  return ['api', '/api/v1/admin/accounts/{id}', params] as const
}

export function useGetApiV1AdminAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AdminAccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.admin.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AdminAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AdminAccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.admin.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AdminAccountsIdActionKey() {
  return ['api', '/api/v1/admin/accounts/{id}/action', 'POST'] as const
}

export function usePostApiV1AdminAccountsIdAction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AdminAccountsIdActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.admin.accounts>['action']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.admin
          .accounts(params)
          .action.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AdminAccountsIdApproveKey() {
  return ['api', '/api/v1/admin/accounts/{id}/approve', 'POST'] as const
}

export function usePostApiV1AdminAccountsIdApprove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AdminAccountsIdApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.admin
          .accounts(params)
          .approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AdminAccountsIdEnableKey() {
  return ['api', '/api/v1/admin/accounts/{id}/enable', 'POST'] as const
}

export function usePostApiV1AdminAccountsIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AdminAccountsIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.admin
          .accounts(params)
          .enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AdminAccountsIdRejectKey() {
  return ['api', '/api/v1/admin/accounts/{id}/reject', 'POST'] as const
}

export function usePostApiV1AdminAccountsIdReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AdminAccountsIdRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.admin
          .accounts(params)
          .reject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AdminAccountsIdUnsilenceKey() {
  return ['api', '/api/v1/admin/accounts/{id}/unsilence', 'POST'] as const
}

export function usePostApiV1AdminAccountsIdUnsilence<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AdminAccountsIdUnsilenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']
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
              ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.admin
          .accounts(params)
          .unsilence.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AdminAccountsIdUnsuspendKey() {
  return ['api', '/api/v1/admin/accounts/{id}/unsuspend', 'POST'] as const
}

export function usePostApiV1AdminAccountsIdUnsuspend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AdminAccountsIdUnsuspendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']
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
              ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.admin
          .accounts(params)
          .unsuspend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AdminReportsKey(
  options?: Parameters<typeof client.api.v1.admin.reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/admin/reports', keyArgs] as const
}

export function useGetApiV1AdminReports<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.admin.reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.admin.reports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.admin.reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AdminReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.admin.reports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.admin.reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AdminReports<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.admin.reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.admin.reports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.admin.reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AdminReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.admin.reports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.admin.reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AdminReportsIdKey(
  params: Parameters<typeof client.api.v1.admin.reports>[0],
) {
  return ['api', '/api/v1/admin/reports/{id}', params] as const
}

export function useGetApiV1AdminReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AdminReportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.admin.reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AdminReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AdminReportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.admin.reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AdminReportsIdAssignToSelfKey() {
  return ['api', '/api/v1/admin/reports/{id}/assign_to_self', 'POST'] as const
}

export function usePostApiV1AdminReportsIdAssignToSelf<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.reports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AdminReportsIdAssignToSelfKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']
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
              ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.admin
          .reports(params)
          .assign_to_self.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AdminReportsIdReopenKey() {
  return ['api', '/api/v1/admin/reports/{id}/reopen', 'POST'] as const
}

export function usePostApiV1AdminReportsIdReopen<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.reports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AdminReportsIdReopenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.admin
          .reports(params)
          .reopen.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AdminReportsIdResolveKey() {
  return ['api', '/api/v1/admin/reports/{id}/resolve', 'POST'] as const
}

export function usePostApiV1AdminReportsIdResolve<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.reports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AdminReportsIdResolveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.admin
          .reports(params)
          .resolve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AdminReportsIdUnassignKey() {
  return ['api', '/api/v1/admin/reports/{id}/unassign', 'POST'] as const
}

export function usePostApiV1AdminReportsIdUnassign<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.reports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AdminReportsIdUnassignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.admin
          .reports(params)
          .unassign.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AnnouncementsKey(
  options?: Parameters<typeof client.api.v1.announcements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/announcements', keyArgs] as const
}

export function useGetApiV1Announcements<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.announcements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.announcements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.announcements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AnnouncementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.announcements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.announcements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Announcements<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.announcements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.announcements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.announcements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AnnouncementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.announcements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.announcements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AnnouncementsIdDismissKey() {
  return ['api', '/api/v1/announcements/{id}/dismiss', 'POST'] as const
}

export function usePostApiV1AnnouncementsIdDismiss<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.announcements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AnnouncementsIdDismissKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.announcements>['dismiss']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .announcements(params)
          .dismiss.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1AnnouncementsIdReactionsNameKey() {
  return ['api', '/api/v1/announcements/{id}/reactions/{name}', 'PUT'] as const
}

export function usePutApiV1AnnouncementsIdReactionsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.announcements>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.announcements>['reactions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AnnouncementsIdReactionsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']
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
              ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .announcements(params)
          .reactions(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AnnouncementsIdReactionsNameKey() {
  return ['api', '/api/v1/announcements/{id}/reactions/{name}', 'DELETE'] as const
}

export function useDeleteApiV1AnnouncementsIdReactionsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.announcements>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.announcements>['reactions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AnnouncementsIdReactionsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .announcements(params)
          .reactions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AppsKey() {
  return ['api', '/api/v1/apps', 'POST'] as const
}

export function usePostApiV1Apps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.apps.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.apps.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.apps.post>[0]
      options?: Parameters<typeof client.api.v1.apps.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.apps.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.apps.post>[0]
        options?: Parameters<typeof client.api.v1.apps.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.apps.post>[0]
            options?: Parameters<typeof client.api.v1.apps.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.apps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppsVerifyCredentialsKey() {
  return ['api', '/api/v1/apps/verify_credentials'] as const
}

export function useGetApiV1AppsVerifyCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.apps.verify_credentials.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.apps.verify_credentials.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.apps.verify_credentials.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppsVerifyCredentialsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.apps.verify_credentials.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.apps.verify_credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppsVerifyCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.apps.verify_credentials.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.apps.verify_credentials.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.apps.verify_credentials.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppsVerifyCredentialsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.apps.verify_credentials.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.apps.verify_credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1BlocksKey(options?: Parameters<typeof client.api.v1.blocks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/blocks', keyArgs] as const
}

export function useGetApiV1Blocks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.blocks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.blocks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BlocksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.blocks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Blocks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.blocks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.blocks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BlocksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.blocks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1BookmarksKey(
  options?: Parameters<typeof client.api.v1.bookmarks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bookmarks', keyArgs] as const
}

export function useGetApiV1Bookmarks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bookmarks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.bookmarks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.bookmarks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BookmarksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.bookmarks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bookmarks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Bookmarks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bookmarks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.bookmarks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.bookmarks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BookmarksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.bookmarks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bookmarks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ConversationsKey(
  options?: Parameters<typeof client.api.v1.conversations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/conversations', keyArgs] as const
}

export function useGetApiV1Conversations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.conversations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.conversations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.conversations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ConversationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.conversations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Conversations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.conversations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.conversations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.conversations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ConversationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.conversations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1ConversationsIdKey() {
  return ['api', '/api/v1/conversations/{id}', 'DELETE'] as const
}

export function useDeleteApiV1ConversationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.conversations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.conversations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.conversations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.conversations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ConversationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.conversations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.conversations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.conversations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.conversations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.conversations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .conversations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ConversationsIdReadKey() {
  return ['api', '/api/v1/conversations/{id}/read', 'POST'] as const
}

export function usePostApiV1ConversationsIdRead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.conversations>['read']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.conversations>['read']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.conversations>['read']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.conversations>['read']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ConversationsIdReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.conversations>['read']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.conversations>['read']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.conversations>['read']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.conversations>['read']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.conversations>['read']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .conversations(params)
          .read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CustomEmojisKey() {
  return ['api', '/api/v1/custom_emojis'] as const
}

export function useGetApiV1CustomEmojis<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.custom_emojis.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.custom_emojis.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.custom_emojis.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1CustomEmojisKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.custom_emojis.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.custom_emojis.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CustomEmojis<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.custom_emojis.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.custom_emojis.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.custom_emojis.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1CustomEmojisKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.custom_emojis.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.custom_emojis.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DirectoryKey(
  options?: Parameters<typeof client.api.v1.directory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/directory', keyArgs] as const
}

export function useGetApiV1Directory<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.directory.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.directory.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.directory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DirectoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.directory.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.directory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Directory<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.directory.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.directory.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.directory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DirectoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.directory.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.directory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DomainBlocksKey(
  options?: Parameters<typeof client.api.v1.domain_blocks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/domain_blocks', keyArgs] as const
}

export function useGetApiV1DomainBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.domain_blocks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.domain_blocks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.domain_blocks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DomainBlocksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.domain_blocks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.domain_blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DomainBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.domain_blocks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.domain_blocks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.domain_blocks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DomainBlocksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.domain_blocks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.domain_blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DomainBlocksKey() {
  return ['api', '/api/v1/domain_blocks', 'POST'] as const
}

export function usePostApiV1DomainBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.domain_blocks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.domain_blocks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.domain_blocks.post>[0]
      options?: Parameters<typeof client.api.v1.domain_blocks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DomainBlocksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.domain_blocks.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.domain_blocks.post>[0]
        options?: Parameters<typeof client.api.v1.domain_blocks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.domain_blocks.post>[0]
            options?: Parameters<typeof client.api.v1.domain_blocks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.domain_blocks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1DomainBlocksKey() {
  return ['api', '/api/v1/domain_blocks', 'DELETE'] as const
}

export function useDeleteApiV1DomainBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.domain_blocks.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.domain_blocks.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.domain_blocks.delete>[0]
      options: Parameters<typeof client.api.v1.domain_blocks.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1DomainBlocksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.domain_blocks.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.domain_blocks.delete>[0]
        options: Parameters<typeof client.api.v1.domain_blocks.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.domain_blocks.delete>[0]
            options: Parameters<typeof client.api.v1.domain_blocks.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.domain_blocks.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EndorsementsKey(
  options?: Parameters<typeof client.api.v1.endorsements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/endorsements', keyArgs] as const
}

export function useGetApiV1Endorsements<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.endorsements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.endorsements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.endorsements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EndorsementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.endorsements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.endorsements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Endorsements<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.endorsements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.endorsements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.endorsements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EndorsementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.endorsements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.endorsements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1FavouritesKey(
  options?: Parameters<typeof client.api.v1.favourites.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/favourites', keyArgs] as const
}

export function useGetApiV1Favourites<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.favourites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.favourites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.favourites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FavouritesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.favourites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.favourites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Favourites<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.favourites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.favourites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.favourites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FavouritesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.favourites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.favourites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1FeaturedTagsKey() {
  return ['api', '/api/v1/featured_tags'] as const
}

export function useGetApiV1FeaturedTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.featured_tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.featured_tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.featured_tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1FeaturedTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.featured_tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.featured_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1FeaturedTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.featured_tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.featured_tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.featured_tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1FeaturedTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.featured_tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.featured_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1FeaturedTagsKey() {
  return ['api', '/api/v1/featured_tags', 'POST'] as const
}

export function usePostApiV1FeaturedTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.featured_tags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.featured_tags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.featured_tags.post>[0]
      options?: Parameters<typeof client.api.v1.featured_tags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1FeaturedTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.featured_tags.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.featured_tags.post>[0]
        options?: Parameters<typeof client.api.v1.featured_tags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.featured_tags.post>[0]
            options?: Parameters<typeof client.api.v1.featured_tags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.featured_tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1FeaturedTagsSuggestionsKey() {
  return ['api', '/api/v1/featured_tags/suggestions'] as const
}

export function useGetApiV1FeaturedTagsSuggestions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.featured_tags.suggestions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.featured_tags.suggestions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.featured_tags.suggestions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FeaturedTagsSuggestionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.featured_tags.suggestions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.featured_tags.suggestions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1FeaturedTagsSuggestions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.featured_tags.suggestions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.featured_tags.suggestions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.featured_tags.suggestions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FeaturedTagsSuggestionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.featured_tags.suggestions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.featured_tags.suggestions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1FeaturedTagsIdKey() {
  return ['api', '/api/v1/featured_tags/{id}', 'DELETE'] as const
}

export function useDeleteApiV1FeaturedTagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.featured_tags>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.featured_tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.featured_tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.featured_tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.featured_tags>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1FeaturedTagsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.featured_tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.featured_tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.featured_tags>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.featured_tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.featured_tags>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .featured_tags(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1FiltersKey() {
  return ['api', '/api/v1/filters'] as const
}

export function useGetApiV1Filters<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.filters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.filters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1FiltersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.filters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Filters<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.filters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.filters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1FiltersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.filters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1FiltersKey() {
  return ['api', '/api/v1/filters', 'POST'] as const
}

export function usePostApiV1Filters<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filters.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.filters.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.filters.post>[0]
      options?: Parameters<typeof client.api.v1.filters.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1FiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.filters.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.filters.post>[0]
        options?: Parameters<typeof client.api.v1.filters.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.filters.post>[0]
            options?: Parameters<typeof client.api.v1.filters.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.filters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1FiltersIdKey(params: Parameters<typeof client.api.v1.filters>[0]) {
  return ['api', '/api/v1/filters/{id}', params] as const
}

export function useGetApiV1FiltersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.filters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FiltersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.filters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1FiltersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.filters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FiltersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.filters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1FiltersIdKey() {
  return ['api', '/api/v1/filters/{id}', 'PUT'] as const
}

export function usePutApiV1FiltersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.filters>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.filters>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1FiltersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.filters>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.filters>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.filters>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.filters>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.filters(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1FiltersIdKey() {
  return ['api', '/api/v1/filters/{id}', 'DELETE'] as const
}

export function useDeleteApiV1FiltersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.filters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.filters>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1FiltersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.filters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.filters>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.filters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.filters>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.filters(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1FollowRequestsKey(
  options?: Parameters<typeof client.api.v1.follow_requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/follow_requests', keyArgs] as const
}

export function useGetApiV1FollowRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.follow_requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.follow_requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.follow_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FollowRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.follow_requests.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.follow_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1FollowRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.follow_requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.follow_requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.follow_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FollowRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.follow_requests.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.follow_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1FollowRequestsIdAuthorizeKey() {
  return ['api', '/api/v1/follow_requests/{id}/authorize', 'POST'] as const
}

export function usePostApiV1FollowRequestsIdAuthorize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.follow_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1FollowRequestsIdAuthorizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']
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
              ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .follow_requests(params)
          .authorize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1FollowRequestsIdRejectKey() {
  return ['api', '/api/v1/follow_requests/{id}/reject', 'POST'] as const
}

export function usePostApiV1FollowRequestsIdReject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.follow_requests>['reject']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.follow_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.follow_requests>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.follow_requests>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.follow_requests>['reject']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1FollowRequestsIdRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.follow_requests>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.follow_requests>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.follow_requests>['reject']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.follow_requests>['reject']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.follow_requests>['reject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .follow_requests(params)
          .reject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1InstanceKey() {
  return ['api', '/api/v1/instance'] as const
}

export function useGetApiV1Instance<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.instance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.instance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.instance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1InstanceKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.instance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.instance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Instance<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.instance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.instance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.instance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1InstanceKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.instance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.instance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1InstanceActivityKey() {
  return ['api', '/api/v1/instance/activity'] as const
}

export function useGetApiV1InstanceActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.instance.activity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.instance.activity.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.instance.activity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InstanceActivityKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.instance.activity.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.instance.activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1InstanceActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.instance.activity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.instance.activity.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.instance.activity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InstanceActivityKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.instance.activity.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.instance.activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1InstancePeersKey() {
  return ['api', '/api/v1/instance/peers'] as const
}

export function useGetApiV1InstancePeers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.instance.peers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.instance.peers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.instance.peers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1InstancePeersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.instance.peers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.instance.peers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1InstancePeers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.instance.peers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.instance.peers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.instance.peers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1InstancePeersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.instance.peers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.instance.peers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ListsKey() {
  return ['api', '/api/v1/lists'] as const
}

export function useGetApiV1Lists<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.lists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.lists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.lists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ListsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.lists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Lists<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.lists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.lists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.lists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ListsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.lists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ListsKey() {
  return ['api', '/api/v1/lists', 'PUT'] as const
}

export function usePutApiV1Lists<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.lists.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.lists.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.lists.put>[0]
      options?: Parameters<typeof client.api.v1.lists.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.lists.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.lists.put>[0]
        options?: Parameters<typeof client.api.v1.lists.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.lists.put>[0]
            options?: Parameters<typeof client.api.v1.lists.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.lists.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ListsKey() {
  return ['api', '/api/v1/lists', 'POST'] as const
}

export function usePostApiV1Lists<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.lists.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.lists.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.lists.post>[0]
      options?: Parameters<typeof client.api.v1.lists.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.lists.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.lists.post>[0]
        options?: Parameters<typeof client.api.v1.lists.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.lists.post>[0]
            options?: Parameters<typeof client.api.v1.lists.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ListsKey() {
  return ['api', '/api/v1/lists', 'DELETE'] as const
}

export function useDeleteApiV1Lists<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.lists.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.lists.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.lists.delete>[0]
      options?: Parameters<typeof client.api.v1.lists.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.lists.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.lists.delete>[0]
        options?: Parameters<typeof client.api.v1.lists.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.lists.delete>[0]
            options?: Parameters<typeof client.api.v1.lists.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.lists.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ListsIdKey(params: Parameters<typeof client.api.v1.lists>[0]) {
  return ['api', '/api/v1/lists/{id}', params] as const
}

export function useGetApiV1ListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ListsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ListsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ListsIdAccountsKey(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/lists/{id}/accounts', params, keyArgs] as const
}

export function useGetApiV1ListsIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ListsIdAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.lists(params).accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ListsIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ListsIdAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.lists(params).accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ListsIdAccountsKey() {
  return ['api', '/api/v1/lists/{id}/accounts', 'POST'] as const
}

export function usePostApiV1ListsIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ListsIdAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .lists(params)
          .accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ListsIdAccountsKey() {
  return ['api', '/api/v1/lists/{id}/accounts', 'DELETE'] as const
}

export function useDeleteApiV1ListsIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ListsIdAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .lists(params)
          .accounts.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1MarkersKey(options: Parameters<typeof client.api.v1.markers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/markers', keyArgs] as const
}

export function useGetApiV1Markers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.markers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.markers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.markers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MarkersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.markers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.markers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Markers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.markers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.markers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.markers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MarkersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.markers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.markers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1MarkersKey() {
  return ['api', '/api/v1/markers', 'POST'] as const
}

export function usePostApiV1Markers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.markers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.markers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.markers.post>[0]
      options?: Parameters<typeof client.api.v1.markers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1MarkersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.markers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.markers.post>[0]
        options?: Parameters<typeof client.api.v1.markers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.markers.post>[0]
            options?: Parameters<typeof client.api.v1.markers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.markers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1MediaKey() {
  return ['api', '/api/v1/media', 'POST'] as const
}

export function usePostApiV1Media<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.media.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.media.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.media.post>[0]
      options?: Parameters<typeof client.api.v1.media.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1MediaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.media.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.media.post>[0]
        options?: Parameters<typeof client.api.v1.media.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.media.post>[0]
            options?: Parameters<typeof client.api.v1.media.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.media.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1MediaIdKey(params: Parameters<typeof client.api.v1.media>[0]) {
  return ['api', '/api/v1/media/{id}', params] as const
}

export function useGetApiV1MediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.media>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1MediaIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.media(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.media>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1MediaIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.media(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1MediaIdKey() {
  return ['api', '/api/v1/media/{id}', 'POST'] as const
}

export function usePostApiV1MediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.media>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.media>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1MediaIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.media>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.media>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.media>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.media>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.media(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1MutesKey(options?: Parameters<typeof client.api.v1.mutes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/mutes', keyArgs] as const
}

export function useGetApiV1Mutes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.mutes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.mutes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.mutes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MutesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.mutes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.mutes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Mutes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.mutes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.mutes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.mutes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MutesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.mutes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.mutes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NotificationsKey(
  options?: Parameters<typeof client.api.v1.notifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/notifications', keyArgs] as const
}

export function useGetApiV1Notifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.notifications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.notifications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Notifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.notifications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.notifications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NotificationsClearKey() {
  return ['api', '/api/v1/notifications/clear', 'POST'] as const
}

export function usePostApiV1NotificationsClear<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notifications.clear.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notifications.clear.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.notifications.clear.post>[0]
      options?: Parameters<typeof client.api.v1.notifications.clear.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NotificationsClearKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.notifications.clear.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.notifications.clear.post>[0]
        options?: Parameters<typeof client.api.v1.notifications.clear.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.notifications.clear.post>[0]
            options?: Parameters<typeof client.api.v1.notifications.clear.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.notifications.clear.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NotificationsIdKey(
  params: Parameters<typeof client.api.v1.notifications>[0],
) {
  return ['api', '/api/v1/notifications/{id}', params] as const
}

export function useGetApiV1NotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.notifications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notifications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.notifications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notifications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NotificationsIdDismissKey() {
  return ['api', '/api/v1/notifications/{id}/dismiss', 'POST'] as const
}

export function usePostApiV1NotificationsIdDismiss<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notifications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NotificationsIdDismissKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.notifications>['dismiss']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .notifications(params)
          .dismiss.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PollsIdKey(params: Parameters<typeof client.api.v1.polls>[0]) {
  return ['api', '/api/v1/polls/{id}', params] as const
}

export function useGetApiV1PollsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.polls>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.polls>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1PollsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.polls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PollsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.polls>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.polls>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1PollsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.polls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PollsIdKey() {
  return ['api', '/api/v1/polls/{id}', 'POST'] as const
}

export function usePostApiV1PollsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.polls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.polls>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.polls>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PollsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.polls>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.polls>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.polls>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.polls>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.polls(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PreferencesKey() {
  return ['api', '/api/v1/preferences'] as const
}

export function useGetApiV1Preferences<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.preferences.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.preferences.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.preferences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1PreferencesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.preferences.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.preferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Preferences<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.preferences.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.preferences.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.preferences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1PreferencesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.preferences.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.preferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PushSubscriptionKey() {
  return ['api', '/api/v1/push/subscription'] as const
}

export function useGetApiV1PushSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.push.subscription.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.push.subscription.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.push.subscription.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PushSubscriptionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.push.subscription.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.push.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PushSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.push.subscription.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.push.subscription.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.push.subscription.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PushSubscriptionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.push.subscription.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.push.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1PushSubscriptionKey() {
  return ['api', '/api/v1/push/subscription', 'PUT'] as const
}

export function usePutApiV1PushSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.push.subscription.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.push.subscription.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.push.subscription.put>[0]
      options?: Parameters<typeof client.api.v1.push.subscription.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1PushSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.push.subscription.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.push.subscription.put>[0]
        options?: Parameters<typeof client.api.v1.push.subscription.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.push.subscription.put>[0]
            options?: Parameters<typeof client.api.v1.push.subscription.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.push.subscription.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1PushSubscriptionKey() {
  return ['api', '/api/v1/push/subscription', 'POST'] as const
}

export function usePostApiV1PushSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.push.subscription.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.push.subscription.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.push.subscription.post>[0]
      options?: Parameters<typeof client.api.v1.push.subscription.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PushSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.push.subscription.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.push.subscription.post>[0]
        options?: Parameters<typeof client.api.v1.push.subscription.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.push.subscription.post>[0]
            options?: Parameters<typeof client.api.v1.push.subscription.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.push.subscription.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1PushSubscriptionKey() {
  return ['api', '/api/v1/push/subscription', 'DELETE'] as const
}

export function useDeleteApiV1PushSubscription<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.push.subscription.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.push.subscription.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.push.subscription.delete>[0]
      options?: Parameters<typeof client.api.v1.push.subscription.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1PushSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.push.subscription.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.push.subscription.delete>[0]
        options?: Parameters<typeof client.api.v1.push.subscription.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.push.subscription.delete>[0]
            options?: Parameters<typeof client.api.v1.push.subscription.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.push.subscription.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsKey() {
  return ['api', '/api/v1/reports', 'POST'] as const
}

export function usePostApiV1Reports<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.reports.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.post>[0]
      options?: Parameters<typeof client.api.v1.reports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.reports.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.post>[0]
        options?: Parameters<typeof client.api.v1.reports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.post>[0]
            options?: Parameters<typeof client.api.v1.reports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ScheduledStatusesKey(
  options?: Parameters<typeof client.api.v1.scheduled_statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/scheduled_statuses', keyArgs] as const
}

export function useGetApiV1ScheduledStatuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.scheduled_statuses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.scheduled_statuses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.scheduled_statuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ScheduledStatusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.scheduled_statuses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.scheduled_statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ScheduledStatuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.scheduled_statuses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.scheduled_statuses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.scheduled_statuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ScheduledStatusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.scheduled_statuses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.scheduled_statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ScheduledStatusesIdKey(
  params: Parameters<typeof client.api.v1.scheduled_statuses>[0],
) {
  return ['api', '/api/v1/scheduled_statuses/{id}', params] as const
}

export function useGetApiV1ScheduledStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.scheduled_statuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ScheduledStatusesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.scheduled_statuses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ScheduledStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.scheduled_statuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ScheduledStatusesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.scheduled_statuses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ScheduledStatusesIdKey() {
  return ['api', '/api/v1/scheduled_statuses/{id}', 'PUT'] as const
}

export function usePutApiV1ScheduledStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.scheduled_statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ScheduledStatusesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .scheduled_statuses(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ScheduledStatusesIdKey() {
  return ['api', '/api/v1/scheduled_statuses/{id}', 'DELETE'] as const
}

export function useDeleteApiV1ScheduledStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.scheduled_statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ScheduledStatusesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .scheduled_statuses(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1StatusesKey() {
  return ['api', '/api/v1/statuses', 'POST'] as const
}

export function usePostApiV1Statuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.statuses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.statuses.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.statuses.post>[0]
      options?: Parameters<typeof client.api.v1.statuses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1StatusesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.statuses.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.statuses.post>[0]
        options?: Parameters<typeof client.api.v1.statuses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.statuses.post>[0]
            options?: Parameters<typeof client.api.v1.statuses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.statuses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1StatusesIdKey(params: Parameters<typeof client.api.v1.statuses>[0]) {
  return ['api', '/api/v1/statuses/{id}', params] as const
}

export function useGetApiV1StatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StatusesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.statuses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1StatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StatusesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.statuses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1StatusesIdKey() {
  return ['api', '/api/v1/statuses/{id}', 'DELETE'] as const
}

export function useDeleteApiV1StatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1StatusesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.statuses>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.statuses>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.statuses(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1StatusesIdBookmarkKey() {
  return ['api', '/api/v1/statuses/{id}/bookmark', 'POST'] as const
}

export function usePostApiV1StatusesIdBookmark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1StatusesIdBookmarkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .statuses(params)
          .bookmark.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1StatusesIdContextKey(
  params: Parameters<typeof client.api.v1.statuses>[0],
) {
  return ['api', '/api/v1/statuses/{id}/context', params] as const
}

export function useGetApiV1StatusesIdContext<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['context']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['context']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['context']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StatusesIdContextKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['context']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.statuses(params).context.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1StatusesIdContext<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['context']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['context']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['context']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StatusesIdContextKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['context']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.statuses(params).context.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1StatusesIdFavouriteKey() {
  return ['api', '/api/v1/statuses/{id}/favourite', 'POST'] as const
}

export function usePostApiV1StatusesIdFavourite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1StatusesIdFavouriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .statuses(params)
          .favourite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1StatusesIdFavouritedByKey(
  params: Parameters<typeof client.api.v1.statuses>[0],
) {
  return ['api', '/api/v1/statuses/{id}/favourited_by', params] as const
}

export function useGetApiV1StatusesIdFavouritedBy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StatusesIdFavouritedByKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .statuses(params)
          .favourited_by.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1StatusesIdFavouritedBy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StatusesIdFavouritedByKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .statuses(params)
          .favourited_by.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1StatusesIdMuteKey() {
  return ['api', '/api/v1/statuses/{id}/mute', 'POST'] as const
}

export function usePostApiV1StatusesIdMute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['mute']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['mute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['mute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['mute']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1StatusesIdMuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['mute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['mute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['mute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.statuses>['mute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.statuses>['mute']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .statuses(params)
          .mute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1StatusesIdPinKey() {
  return ['api', '/api/v1/statuses/{id}/pin', 'POST'] as const
}

export function usePostApiV1StatusesIdPin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['pin']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['pin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['pin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['pin']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1StatusesIdPinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['pin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['pin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['pin']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.statuses>['pin']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.statuses>['pin']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.statuses(params).pin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1StatusesIdReblogKey() {
  return ['api', '/api/v1/statuses/{id}/reblog', 'POST'] as const
}

export function usePostApiV1StatusesIdReblog<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1StatusesIdReblogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .statuses(params)
          .reblog.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1StatusesIdRebloggedByKey(
  params: Parameters<typeof client.api.v1.statuses>[0],
) {
  return ['api', '/api/v1/statuses/{id}/reblogged_by', params] as const
}

export function useGetApiV1StatusesIdRebloggedBy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StatusesIdRebloggedByKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.statuses(params).reblogged_by.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1StatusesIdRebloggedBy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StatusesIdRebloggedByKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.statuses(params).reblogged_by.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1StatusesIdUnbookmarkKey() {
  return ['api', '/api/v1/statuses/{id}/unbookmark', 'POST'] as const
}

export function usePostApiV1StatusesIdUnbookmark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1StatusesIdUnbookmarkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .statuses(params)
          .unbookmark.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1StatusesIdUnfavouriteKey() {
  return ['api', '/api/v1/statuses/{id}/unfavourite', 'POST'] as const
}

export function usePostApiV1StatusesIdUnfavourite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1StatusesIdUnfavouriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .statuses(params)
          .unfavourite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1StatusesIdUnmuteKey() {
  return ['api', '/api/v1/statuses/{id}/unmute', 'POST'] as const
}

export function usePostApiV1StatusesIdUnmute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1StatusesIdUnmuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .statuses(params)
          .unmute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1StatusesIdUnpinKey() {
  return ['api', '/api/v1/statuses/{id}/unpin', 'POST'] as const
}

export function usePostApiV1StatusesIdUnpin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1StatusesIdUnpinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .statuses(params)
          .unpin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1StatusesIdUnreblogKey() {
  return ['api', '/api/v1/statuses/{id}/unreblog', 'POST'] as const
}

export function usePostApiV1StatusesIdUnreblog<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1StatusesIdUnreblogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .statuses(params)
          .unreblog.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SuggestionsKey(
  options?: Parameters<typeof client.api.v1.suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/suggestions', keyArgs] as const
}

export function useGetApiV1Suggestions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.suggestions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.suggestions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.suggestions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SuggestionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.suggestions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.suggestions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Suggestions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.suggestions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.suggestions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.suggestions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SuggestionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.suggestions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.suggestions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1SuggestionsIdKey() {
  return ['api', '/api/v1/suggestions/{id}', 'DELETE'] as const
}

export function useDeleteApiV1SuggestionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.suggestions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.suggestions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.suggestions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.suggestions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.suggestions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SuggestionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.suggestions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.suggestions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.suggestions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.suggestions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.suggestions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .suggestions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TimelinesHomeKey(
  options?: Parameters<typeof client.api.v1.timelines.home.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/timelines/home', keyArgs] as const
}

export function useGetApiV1TimelinesHome<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.timelines.home.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.timelines.home.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.timelines.home.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TimelinesHomeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.timelines.home.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.timelines.home.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TimelinesHome<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.timelines.home.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.timelines.home.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.timelines.home.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TimelinesHomeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.timelines.home.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.timelines.home.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TimelinesListListIdKey(
  params: Parameters<typeof client.api.v1.timelines.list>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.timelines.list>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/timelines/list/{list_id}', params, keyArgs] as const
}

export function useGetApiV1TimelinesListListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.timelines.list>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.list>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.timelines.list>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TimelinesListListIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.list>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.timelines.list(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TimelinesListListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.timelines.list>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.list>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.timelines.list>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TimelinesListListIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.list>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.timelines.list(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TimelinesPublicKey(
  options?: Parameters<typeof client.api.v1.timelines.public.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/timelines/public', keyArgs] as const
}

export function useGetApiV1TimelinesPublic<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.timelines.public.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.timelines.public.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.timelines.public.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TimelinesPublicKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.timelines.public.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.timelines.public.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TimelinesPublic<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.timelines.public.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.timelines.public.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.timelines.public.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TimelinesPublicKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.timelines.public.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.timelines.public.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TimelinesTagHashtagKey(
  params: Parameters<typeof client.api.v1.timelines.tag>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.timelines.tag>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/timelines/tag/{hashtag}', params, keyArgs] as const
}

export function useGetApiV1TimelinesTagHashtag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.tag>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.timelines.tag>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.tag>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.timelines.tag>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TimelinesTagHashtagKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.tag>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.timelines.tag(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TimelinesTagHashtag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.tag>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.timelines.tag>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.tag>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.timelines.tag>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TimelinesTagHashtagKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.tag>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.timelines.tag(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TrendsKey(options?: Parameters<typeof client.api.v1.trends.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/trends', keyArgs] as const
}

export function useGetApiV1Trends<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.trends.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.trends.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.trends.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TrendsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.trends.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.trends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Trends<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.trends.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.trends.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.trends.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TrendsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.trends.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.trends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2SearchKey(options: Parameters<typeof client.api.v2.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/search', keyArgs] as const
}

export function useGetApiV2Search<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2SearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Search<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2SearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOauthAuthorizeKey(options: Parameters<typeof client.oauth.authorize.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/authorize', keyArgs] as const
}

export function useGetOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.oauth.authorize.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthAuthorizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.oauth.authorize.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthAuthorizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOauthRevokeKey() {
  return ['oauth', '/oauth/revoke', 'POST'] as const
}

export function usePostOauthRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.revoke.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth.revoke.post>[0]
      options?: Parameters<typeof client.oauth.revoke.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth.revoke.post>[0]
        options?: Parameters<typeof client.oauth.revoke.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth.revoke.post>[0]
            options?: Parameters<typeof client.oauth.revoke.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthTokenKey() {
  return ['oauth', '/oauth/token', 'POST'] as const
}

export function usePostOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth.token.post>[0]
      options?: Parameters<typeof client.oauth.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth.token.post>[0]
        options?: Parameters<typeof client.oauth.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth.token.post>[0]
            options?: Parameters<typeof client.oauth.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
