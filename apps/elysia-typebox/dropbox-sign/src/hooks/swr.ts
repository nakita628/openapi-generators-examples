import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getApiAppKey() {
  return ['api_app'] as const
}

export function getApiKeyKey() {
  return ['api_key'] as const
}

export function getBulkSendJobKey() {
  return ['bulk_send_job'] as const
}

export function getDocumentKey() {
  return ['document'] as const
}

export function getEmbeddedKey() {
  return ['embedded'] as const
}

export function getFaxKey() {
  return ['fax'] as const
}

export function getFaxLineKey() {
  return ['fax_line'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getReportKey() {
  return ['report'] as const
}

export function getSignatureRequestKey() {
  return ['signature_request'] as const
}

export function getTeamKey() {
  return ['team'] as const
}

export function getTemplateKey() {
  return ['template'] as const
}

export function getUnclaimedDraftKey() {
  return ['unclaimed_draft'] as const
}

export function getGetApiKeyKey(options?: Parameters<typeof client.api_key.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api_key', '/api_key', keyArgs] as const
}

export function useGetApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.api_key.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_key.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api_key.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api_key.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.api_key.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_key.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api_key.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api_key.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiKeyKey() {
  return ['api_key', '/api_key', 'POST'] as const
}

export function usePostApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.api_key.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_key.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api_key.post>[0]
      options?: Parameters<typeof client.api_key.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api_key.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api_key.post>[0]
        options?: Parameters<typeof client.api_key.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api_key.post>[0]
            options?: Parameters<typeof client.api_key.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_key.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiKeyApiKeyIdKey(
  params: Parameters<typeof client.api_key>[0],
  options?: Parameters<ReturnType<typeof client.api_key>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api_key', '/api_key/{api_key_id}', params, keyArgs] as const
}

export function useGetApiKeyApiKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_key>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_key>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_key>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api_key>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeyApiKeyIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_key>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_key(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKeyApiKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_key>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_key>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_key>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api_key>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeyApiKeyIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_key>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_key(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiKeyApiKeyIdKey() {
  return ['api_key', '/api_key/{api_key_id}', 'PUT'] as const
}

export function usePutApiKeyApiKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_key>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api_key>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_key>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api_key>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api_key>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiKeyApiKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_key>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api_key>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api_key>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api_key>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api_key>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_key(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiKeyApiKeyIdKey() {
  return ['api_key', '/api_key/{api_key_id}', 'DELETE'] as const
}

export function useDeleteApiKeyApiKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_key>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.api_key>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_key>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api_key>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api_key>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiKeyApiKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_key>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api_key>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api_key>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api_key>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api_key>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_key(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountCreateKey() {
  return ['account', '/account/create', 'POST'] as const
}

export function usePostAccountCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.account.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.create.post>[0]
      options?: Parameters<typeof client.account.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.create.post>[0]
        options?: Parameters<typeof client.account.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.create.post>[0]
            options?: Parameters<typeof client.account.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountKey(options?: Parameters<typeof client.account.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account', keyArgs] as const
}

export function useGetAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountKey() {
  return ['account', '/account', 'PUT'] as const
}

export function usePutAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.put>[0]
      options?: Parameters<typeof client.account.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.put>[0]
        options?: Parameters<typeof client.account.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.put>[0]
            options?: Parameters<typeof client.account.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountSettingsKey(
  options?: Parameters<typeof client.account.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/settings', keyArgs] as const
}

export function useGetAccountSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.account.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.account.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountSettingsKey() {
  return ['account', '/account/settings', 'POST'] as const
}

export function usePostAccountSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.account.settings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.settings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.settings.post>[0]
      options?: Parameters<typeof client.account.settings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.settings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.settings.post>[0]
        options?: Parameters<typeof client.account.settings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.settings.post>[0]
            options?: Parameters<typeof client.account.settings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.settings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountVerifyKey() {
  return ['account', '/account/verify', 'POST'] as const
}

export function usePostAccountVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.account.verify.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.verify.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.verify.post>[0]
      options?: Parameters<typeof client.account.verify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.verify.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.verify.post>[0]
        options?: Parameters<typeof client.account.verify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.verify.post>[0]
            options?: Parameters<typeof client.account.verify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAppKey() {
  return ['api_app', '/api_app', 'POST'] as const
}

export function usePostApiApp<
  TError = Exclude<Awaited<ReturnType<typeof client.api_app.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_app.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api_app.post>[0]
      options?: Parameters<typeof client.api_app.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAppKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api_app.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api_app.post>[0]
        options?: Parameters<typeof client.api_app.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api_app.post>[0]
            options?: Parameters<typeof client.api_app.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_app.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAppClientIdKey(params: Parameters<typeof client.api_app>[0]) {
  return ['api_app', '/api_app/{client_id}', params] as const
}

export function useGetApiAppClientId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_app>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_app>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api_app>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAppClientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_app>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_app(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAppClientId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_app>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_app>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api_app>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAppClientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_app>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_app(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAppClientIdKey() {
  return ['api_app', '/api_app/{client_id}', 'PUT'] as const
}

export function usePutApiAppClientId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_app>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api_app>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_app>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api_app>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api_app>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAppClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_app>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api_app>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api_app>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api_app>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api_app>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_app(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAppClientIdKey() {
  return ['api_app', '/api_app/{client_id}', 'DELETE'] as const
}

export function useDeleteApiAppClientId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_app>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.api_app>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_app>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api_app>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api_app>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAppClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_app>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api_app>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api_app>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api_app>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api_app>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_app(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAppListKey(options?: Parameters<typeof client.api_app.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api_app', '/api_app/list', keyArgs] as const
}

export function useGetApiAppList<
  TError = Exclude<Awaited<ReturnType<typeof client.api_app.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_app.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api_app.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAppListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api_app.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_app.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAppList<
  TError = Exclude<Awaited<ReturnType<typeof client.api_app.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_app.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api_app.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAppListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api_app.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_app.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBulkSendJobBulkSendJobIdKey(
  params: Parameters<typeof client.bulk_send_job>[0],
  options?: Parameters<ReturnType<typeof client.bulk_send_job>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk_send_job', '/bulk_send_job/{bulk_send_job_id}', params, keyArgs] as const
}

export function useGetBulkSendJobBulkSendJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk_send_job>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulk_send_job>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bulk_send_job>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bulk_send_job>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBulkSendJobBulkSendJobIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bulk_send_job>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bulk_send_job(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBulkSendJobBulkSendJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk_send_job>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulk_send_job>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bulk_send_job>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bulk_send_job>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBulkSendJobBulkSendJobIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bulk_send_job>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bulk_send_job(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBulkSendJobListKey(
  options?: Parameters<typeof client.bulk_send_job.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk_send_job', '/bulk_send_job/list', keyArgs] as const
}

export function useGetBulkSendJobList<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk_send_job.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bulk_send_job.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bulk_send_job.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBulkSendJobListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.bulk_send_job.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bulk_send_job.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBulkSendJobList<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk_send_job.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bulk_send_job.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bulk_send_job.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBulkSendJobListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.bulk_send_job.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bulk_send_job.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDocumentDetectFieldsKey() {
  return ['document', '/document/detect_fields', 'POST'] as const
}

export function usePostDocumentDetectFields<
  TError = Exclude<Awaited<ReturnType<typeof client.document.detect_fields.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.document.detect_fields.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.document.detect_fields.post>[0]
      options?: Parameters<typeof client.document.detect_fields.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentDetectFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.document.detect_fields.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.document.detect_fields.post>[0]
        options?: Parameters<typeof client.document.detect_fields.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.document.detect_fields.post>[0]
            options?: Parameters<typeof client.document.detect_fields.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.document.detect_fields.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmbeddedEditUrlTemplateIdKey() {
  return ['embedded', '/embedded/edit_url/{template_id}', 'POST'] as const
}

export function usePostEmbeddedEditUrlTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.embedded.edit_url>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.embedded.edit_url>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.embedded.edit_url>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.embedded.edit_url>['post']>[0]
        options?: Parameters<ReturnType<typeof client.embedded.edit_url>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmbeddedEditUrlTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.embedded.edit_url>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.embedded.edit_url>['post']>[0]
        options?: Parameters<ReturnType<typeof client.embedded.edit_url>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.embedded.edit_url>['post']>[0]
            options?: Parameters<ReturnType<typeof client.embedded.edit_url>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.embedded.edit_url(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmbeddedSignUrlSignatureIdKey(
  params: Parameters<typeof client.embedded.sign_url>[0],
) {
  return ['embedded', '/embedded/sign_url/{signature_id}', params] as const
}

export function useGetEmbeddedSignUrlSignatureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.embedded.sign_url>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.embedded.sign_url>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.embedded.sign_url>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.embedded.sign_url>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmbeddedSignUrlSignatureIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.embedded.sign_url>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.embedded.sign_url(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmbeddedSignUrlSignatureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.embedded.sign_url>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.embedded.sign_url>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.embedded.sign_url>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.embedded.sign_url>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmbeddedSignUrlSignatureIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.embedded.sign_url>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.embedded.sign_url(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFaxFaxIdKey(params: Parameters<typeof client.fax>[0]) {
  return ['fax', '/fax/{fax_id}', params] as const
}

export function useGetFaxFaxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fax>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fax>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.fax>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fax>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFaxFaxIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.fax>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFaxFaxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fax>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fax>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.fax>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fax>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFaxFaxIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.fax>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFaxFaxIdKey() {
  return ['fax', '/fax/{fax_id}', 'DELETE'] as const
}

export function useDeleteFaxFaxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fax>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.fax>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.fax>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.fax>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFaxFaxIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.fax>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.fax>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.fax>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.fax>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.fax(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFaxFilesFaxIdKey(params: Parameters<typeof client.fax.files>[0]) {
  return ['fax', '/fax/files/{fax_id}', params] as const
}

export function useGetFaxFilesFaxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fax.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fax.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax.files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fax.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxFilesFaxIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax.files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFaxFilesFaxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fax.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fax.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax.files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fax.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxFilesFaxIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax.files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFaxLineAddUserKey() {
  return ['fax_line', '/fax_line/add_user', 'PUT'] as const
}

export function usePutFaxLineAddUser<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.add_user.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax_line.add_user.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fax_line.add_user.put>[0]
      options?: Parameters<typeof client.fax_line.add_user.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFaxLineAddUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fax_line.add_user.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fax_line.add_user.put>[0]
        options?: Parameters<typeof client.fax_line.add_user.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fax_line.add_user.put>[0]
            options?: Parameters<typeof client.fax_line.add_user.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.fax_line.add_user.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFaxLineAreaCodesKey(
  options: Parameters<typeof client.fax_line.area_codes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fax_line', '/fax_line/area_codes', keyArgs] as const
}

export function useGetFaxLineAreaCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.area_codes.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax_line.area_codes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.fax_line.area_codes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxLineAreaCodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.fax_line.area_codes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax_line.area_codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFaxLineAreaCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.area_codes.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax_line.area_codes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.fax_line.area_codes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxLineAreaCodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.fax_line.area_codes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax_line.area_codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFaxLineCreateKey() {
  return ['fax_line', '/fax_line/create', 'POST'] as const
}

export function usePostFaxLineCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax_line.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fax_line.create.post>[0]
      options?: Parameters<typeof client.fax_line.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFaxLineCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fax_line.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fax_line.create.post>[0]
        options?: Parameters<typeof client.fax_line.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fax_line.create.post>[0]
            options?: Parameters<typeof client.fax_line.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.fax_line.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFaxLineKey(options: Parameters<typeof client.fax_line.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fax_line', '/fax_line', keyArgs] as const
}

export function useGetFaxLine<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax_line.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.fax_line.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxLineKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.fax_line.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax_line.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFaxLine<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax_line.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.fax_line.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxLineKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.fax_line.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax_line.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFaxLineKey() {
  return ['fax_line', '/fax_line', 'DELETE'] as const
}

export function useDeleteFaxLine<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax_line.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fax_line.delete>[0]
      options?: Parameters<typeof client.fax_line.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFaxLineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fax_line.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fax_line.delete>[0]
        options?: Parameters<typeof client.fax_line.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fax_line.delete>[0]
            options?: Parameters<typeof client.fax_line.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.fax_line.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFaxLineListKey(options?: Parameters<typeof client.fax_line.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fax_line', '/fax_line/list', keyArgs] as const
}

export function useGetFaxLineList<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax_line.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fax_line.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxLineListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.fax_line.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax_line.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFaxLineList<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax_line.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fax_line.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxLineListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.fax_line.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax_line.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFaxLineRemoveUserKey() {
  return ['fax_line', '/fax_line/remove_user', 'PUT'] as const
}

export function usePutFaxLineRemoveUser<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.remove_user.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax_line.remove_user.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fax_line.remove_user.put>[0]
      options?: Parameters<typeof client.fax_line.remove_user.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFaxLineRemoveUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fax_line.remove_user.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fax_line.remove_user.put>[0]
        options?: Parameters<typeof client.fax_line.remove_user.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fax_line.remove_user.put>[0]
            options?: Parameters<typeof client.fax_line.remove_user.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.fax_line.remove_user.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFaxListKey(options?: Parameters<typeof client.fax.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fax', '/fax/list', keyArgs] as const
}

export function useGetFaxList<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fax.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.fax.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFaxList<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fax.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.fax.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFaxSendKey() {
  return ['fax', '/fax/send', 'POST'] as const
}

export function usePostFaxSend<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fax.send.post>[0]
      options?: Parameters<typeof client.fax.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFaxSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fax.send.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fax.send.post>[0]
        options?: Parameters<typeof client.fax.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fax.send.post>[0]
            options?: Parameters<typeof client.fax.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.fax.send.post(arg.body, arg.options)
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

export function getPostOauthTokenRefreshKey() {
  return ['oauth', '/oauth/token?refresh', 'POST'] as const
}

export function usePostOauthTokenRefresh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['token?refresh']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth)['token?refresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.oauth)['token?refresh']['post']>[0]
      options?: Parameters<(typeof client.oauth)['token?refresh']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthTokenRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth)['token?refresh']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.oauth)['token?refresh']['post']>[0]
        options?: Parameters<(typeof client.oauth)['token?refresh']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.oauth)['token?refresh']['post']>[0]
            options?: Parameters<(typeof client.oauth)['token?refresh']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth['token?refresh'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReportCreateKey() {
  return ['report', '/report/create', 'POST'] as const
}

export function usePostReportCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.report.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.report.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.report.create.post>[0]
      options?: Parameters<typeof client.report.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.report.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.report.create.post>[0]
        options?: Parameters<typeof client.report.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.report.create.post>[0]
            options?: Parameters<typeof client.report.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.report.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignatureRequestBulkCreateEmbeddedWithTemplateKey() {
  return [
    'signature_request',
    '/signature_request/bulk_create_embedded_with_template',
    'POST',
  ] as const
}

export function usePostSignatureRequestBulkCreateEmbeddedWithTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.signature_request.bulk_create_embedded_with_template.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.signature_request.bulk_create_embedded_with_template.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.signature_request.bulk_create_embedded_with_template.post>[0]
      options?: Parameters<
        typeof client.signature_request.bulk_create_embedded_with_template.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignatureRequestBulkCreateEmbeddedWithTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.signature_request.bulk_create_embedded_with_template.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.signature_request.bulk_create_embedded_with_template.post>[0]
        options?: Parameters<
          typeof client.signature_request.bulk_create_embedded_with_template.post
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
              typeof client.signature_request.bulk_create_embedded_with_template.post
            >[0]
            options?: Parameters<
              typeof client.signature_request.bulk_create_embedded_with_template.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.signature_request.bulk_create_embedded_with_template.post(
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

export function getPostSignatureRequestBulkSendWithTemplateKey() {
  return ['signature_request', '/signature_request/bulk_send_with_template', 'POST'] as const
}

export function usePostSignatureRequestBulkSendWithTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.signature_request.bulk_send_with_template.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.signature_request.bulk_send_with_template.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.signature_request.bulk_send_with_template.post>[0]
      options?: Parameters<typeof client.signature_request.bulk_send_with_template.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignatureRequestBulkSendWithTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.signature_request.bulk_send_with_template.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.signature_request.bulk_send_with_template.post>[0]
        options?: Parameters<typeof client.signature_request.bulk_send_with_template.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.signature_request.bulk_send_with_template.post>[0]
            options?: Parameters<typeof client.signature_request.bulk_send_with_template.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.signature_request.bulk_send_with_template.post(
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

export function getPostSignatureRequestCancelSignatureRequestIdKey() {
  return ['signature_request', '/signature_request/cancel/{signature_request_id}', 'POST'] as const
}

export function usePostSignatureRequestCancelSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.cancel>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.cancel>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.cancel>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.signature_request.cancel>['post']>[0]
        options?: Parameters<ReturnType<typeof client.signature_request.cancel>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignatureRequestCancelSignatureRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.cancel>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.signature_request.cancel>['post']>[0]
        options?: Parameters<ReturnType<typeof client.signature_request.cancel>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.signature_request.cancel>['post']>[0]
            options?: Parameters<ReturnType<typeof client.signature_request.cancel>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.signature_request
          .cancel(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignatureRequestCreateEmbeddedKey() {
  return ['signature_request', '/signature_request/create_embedded', 'POST'] as const
}

export function usePostSignatureRequestCreateEmbedded<
  TError = Exclude<
    Awaited<ReturnType<typeof client.signature_request.create_embedded.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.signature_request.create_embedded.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.signature_request.create_embedded.post>[0]
      options?: Parameters<typeof client.signature_request.create_embedded.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignatureRequestCreateEmbeddedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.signature_request.create_embedded.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.signature_request.create_embedded.post>[0]
        options?: Parameters<typeof client.signature_request.create_embedded.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.signature_request.create_embedded.post>[0]
            options?: Parameters<typeof client.signature_request.create_embedded.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.signature_request.create_embedded.post(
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

export function getPostSignatureRequestCreateEmbeddedWithTemplateKey() {
  return ['signature_request', '/signature_request/create_embedded_with_template', 'POST'] as const
}

export function usePostSignatureRequestCreateEmbeddedWithTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.signature_request.create_embedded_with_template.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.signature_request.create_embedded_with_template.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.signature_request.create_embedded_with_template.post>[0]
      options?: Parameters<typeof client.signature_request.create_embedded_with_template.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignatureRequestCreateEmbeddedWithTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.signature_request.create_embedded_with_template.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.signature_request.create_embedded_with_template.post>[0]
        options?: Parameters<typeof client.signature_request.create_embedded_with_template.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.signature_request.create_embedded_with_template.post>[0]
            options?: Parameters<
              typeof client.signature_request.create_embedded_with_template.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.signature_request.create_embedded_with_template.post(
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

export function getPutSignatureRequestEditSignatureRequestIdKey() {
  return ['signature_request', '/signature_request/edit/{signature_request_id}', 'PUT'] as const
}

export function usePutSignatureRequestEditSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.edit>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.edit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.signature_request.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.signature_request.edit>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSignatureRequestEditSignatureRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.signature_request.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.signature_request.edit>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.signature_request.edit>['put']>[0]
            options?: Parameters<ReturnType<typeof client.signature_request.edit>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.signature_request
          .edit(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSignatureRequestEditEmbeddedSignatureRequestIdKey() {
  return [
    'signature_request',
    '/signature_request/edit_embedded/{signature_request_id}',
    'PUT',
  ] as const
}

export function usePutSignatureRequestEditEmbeddedSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.edit_embedded>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.edit_embedded>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.edit_embedded>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.signature_request.edit_embedded>['put']>[0]
        options?: Parameters<ReturnType<typeof client.signature_request.edit_embedded>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSignatureRequestEditEmbeddedSignatureRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.edit_embedded>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.signature_request.edit_embedded>['put']>[0]
        options?: Parameters<ReturnType<typeof client.signature_request.edit_embedded>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.signature_request.edit_embedded>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.signature_request.edit_embedded>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.signature_request
          .edit_embedded(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSignatureRequestEditEmbeddedWithTemplateSignatureRequestIdKey() {
  return [
    'signature_request',
    '/signature_request/edit_embedded_with_template/{signature_request_id}',
    'PUT',
  ] as const
}

export function usePutSignatureRequestEditEmbeddedWithTemplateSignatureRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.edit_embedded_with_template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSignatureRequestEditEmbeddedWithTemplateSignatureRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']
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
              ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.signature_request
          .edit_embedded_with_template(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSignatureRequestEditWithTemplateSignatureRequestIdKey() {
  return [
    'signature_request',
    '/signature_request/edit_with_template/{signature_request_id}',
    'PUT',
  ] as const
}

export function usePutSignatureRequestEditWithTemplateSignatureRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.edit_with_template>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.edit_with_template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.edit_with_template>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.signature_request.edit_with_template>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.signature_request.edit_with_template>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSignatureRequestEditWithTemplateSignatureRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.edit_with_template>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.signature_request.edit_with_template>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.signature_request.edit_with_template>['put']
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
              ReturnType<typeof client.signature_request.edit_with_template>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.signature_request.edit_with_template>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.signature_request
          .edit_with_template(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSignatureRequestFilesSignatureRequestIdKey(
  params: Parameters<typeof client.signature_request.files>[0],
  options?: Parameters<ReturnType<typeof client.signature_request.files>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'signature_request',
    '/signature_request/files/{signature_request_id}',
    params,
    keyArgs,
  ] as const
}

export function useGetSignatureRequestFilesSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.signature_request.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignatureRequestFilesSignatureRequestIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.signature_request.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSignatureRequestFilesSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.signature_request.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignatureRequestFilesSignatureRequestIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.signature_request.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSignatureRequestFilesAsDataUriSignatureRequestIdKey(
  params: Parameters<typeof client.signature_request.files_as_data_uri>[0],
) {
  return [
    'signature_request',
    '/signature_request/files_as_data_uri/{signature_request_id}',
    params,
  ] as const
}

export function useGetSignatureRequestFilesAsDataUriSignatureRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.files_as_data_uri>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignatureRequestFilesAsDataUriSignatureRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.signature_request
          .files_as_data_uri(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSignatureRequestFilesAsDataUriSignatureRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.files_as_data_uri>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignatureRequestFilesAsDataUriSignatureRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.signature_request
          .files_as_data_uri(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSignatureRequestFilesAsFileUrlSignatureRequestIdKey(
  params: Parameters<typeof client.signature_request.files_as_file_url>[0],
  options?: Parameters<ReturnType<typeof client.signature_request.files_as_file_url>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'signature_request',
    '/signature_request/files_as_file_url/{signature_request_id}',
    params,
    keyArgs,
  ] as const
}

export function useGetSignatureRequestFilesAsFileUrlSignatureRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.files_as_file_url>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.files_as_file_url>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_file_url>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.signature_request.files_as_file_url>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignatureRequestFilesAsFileUrlSignatureRequestIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_file_url>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.signature_request
          .files_as_file_url(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSignatureRequestFilesAsFileUrlSignatureRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.files_as_file_url>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.files_as_file_url>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_file_url>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.signature_request.files_as_file_url>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignatureRequestFilesAsFileUrlSignatureRequestIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_file_url>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.signature_request
          .files_as_file_url(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSignatureRequestSignatureRequestIdKey(
  params: Parameters<typeof client.signature_request>[0],
) {
  return ['signature_request', '/signature_request/{signature_request_id}', params] as const
}

export function useGetSignatureRequestSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.signature_request>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignatureRequestSignatureRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.signature_request(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSignatureRequestSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.signature_request>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignatureRequestSignatureRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.signature_request(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSignatureRequestListKey(
  options?: Parameters<typeof client.signature_request.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['signature_request', '/signature_request/list', keyArgs] as const
}

export function useGetSignatureRequestList<
  TError = Exclude<Awaited<ReturnType<typeof client.signature_request.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.signature_request.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.signature_request.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignatureRequestListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.signature_request.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.signature_request.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSignatureRequestList<
  TError = Exclude<Awaited<ReturnType<typeof client.signature_request.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.signature_request.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.signature_request.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSignatureRequestListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.signature_request.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.signature_request.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSignatureRequestReleaseHoldSignatureRequestIdKey() {
  return [
    'signature_request',
    '/signature_request/release_hold/{signature_request_id}',
    'POST',
  ] as const
}

export function usePostSignatureRequestReleaseHoldSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.release_hold>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.release_hold>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.release_hold>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.signature_request.release_hold>['post']>[0]
        options?: Parameters<ReturnType<typeof client.signature_request.release_hold>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignatureRequestReleaseHoldSignatureRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.release_hold>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.signature_request.release_hold>['post']>[0]
        options?: Parameters<ReturnType<typeof client.signature_request.release_hold>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.signature_request.release_hold>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.signature_request.release_hold>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.signature_request
          .release_hold(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignatureRequestRemindSignatureRequestIdKey() {
  return ['signature_request', '/signature_request/remind/{signature_request_id}', 'POST'] as const
}

export function usePostSignatureRequestRemindSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.remind>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.remind>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.remind>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.signature_request.remind>['post']>[0]
        options?: Parameters<ReturnType<typeof client.signature_request.remind>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignatureRequestRemindSignatureRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.remind>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.signature_request.remind>['post']>[0]
        options?: Parameters<ReturnType<typeof client.signature_request.remind>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.signature_request.remind>['post']>[0]
            options?: Parameters<ReturnType<typeof client.signature_request.remind>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.signature_request
          .remind(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignatureRequestRemoveSignatureRequestIdKey() {
  return ['signature_request', '/signature_request/remove/{signature_request_id}', 'POST'] as const
}

export function usePostSignatureRequestRemoveSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.remove>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.remove>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.remove>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.signature_request.remove>['post']>[0]
        options?: Parameters<ReturnType<typeof client.signature_request.remove>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignatureRequestRemoveSignatureRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.remove>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.signature_request.remove>['post']>[0]
        options?: Parameters<ReturnType<typeof client.signature_request.remove>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.signature_request.remove>['post']>[0]
            options?: Parameters<ReturnType<typeof client.signature_request.remove>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.signature_request
          .remove(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignatureRequestSendKey() {
  return ['signature_request', '/signature_request/send', 'POST'] as const
}

export function usePostSignatureRequestSend<
  TError = Exclude<Awaited<ReturnType<typeof client.signature_request.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.signature_request.send.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.signature_request.send.post>[0]
      options?: Parameters<typeof client.signature_request.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignatureRequestSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.signature_request.send.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.signature_request.send.post>[0]
        options?: Parameters<typeof client.signature_request.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.signature_request.send.post>[0]
            options?: Parameters<typeof client.signature_request.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.signature_request.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignatureRequestSendWithTemplateKey() {
  return ['signature_request', '/signature_request/send_with_template', 'POST'] as const
}

export function usePostSignatureRequestSendWithTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.signature_request.send_with_template.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.signature_request.send_with_template.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.signature_request.send_with_template.post>[0]
      options?: Parameters<typeof client.signature_request.send_with_template.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignatureRequestSendWithTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.signature_request.send_with_template.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.signature_request.send_with_template.post>[0]
        options?: Parameters<typeof client.signature_request.send_with_template.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.signature_request.send_with_template.post>[0]
            options?: Parameters<typeof client.signature_request.send_with_template.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.signature_request.send_with_template.post(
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

export function getPostSignatureRequestUpdateSignatureRequestIdKey() {
  return ['signature_request', '/signature_request/update/{signature_request_id}', 'POST'] as const
}

export function usePostSignatureRequestUpdateSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.update>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.update>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.update>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.signature_request.update>['post']>[0]
        options?: Parameters<ReturnType<typeof client.signature_request.update>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignatureRequestUpdateSignatureRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.signature_request.update>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.signature_request.update>['post']>[0]
        options?: Parameters<ReturnType<typeof client.signature_request.update>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.signature_request.update>['post']>[0]
            options?: Parameters<ReturnType<typeof client.signature_request.update>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.signature_request
          .update(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutTeamAddMemberKey() {
  return ['team', '/team/add_member', 'PUT'] as const
}

export function usePutTeamAddMember<
  TError = Exclude<Awaited<ReturnType<typeof client.team.add_member.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.add_member.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.team.add_member.put>[0]
      options?: Parameters<typeof client.team.add_member.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTeamAddMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.team.add_member.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.team.add_member.put>[0]
        options?: Parameters<typeof client.team.add_member.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.team.add_member.put>[0]
            options?: Parameters<typeof client.team.add_member.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.team.add_member.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTeamCreateKey() {
  return ['team', '/team/create', 'POST'] as const
}

export function usePostTeamCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.team.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.team.create.post>[0]
      options?: Parameters<typeof client.team.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTeamCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.team.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.team.create.post>[0]
        options?: Parameters<typeof client.team.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.team.create.post>[0]
            options?: Parameters<typeof client.team.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.team.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTeamDestroyKey() {
  return ['team', '/team/destroy', 'DELETE'] as const
}

export function useDeleteTeamDestroy<
  TError = Exclude<Awaited<ReturnType<typeof client.team.destroy.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.destroy.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.team.destroy.delete>[0]
      options?: Parameters<typeof client.team.destroy.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTeamDestroyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.team.destroy.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.team.destroy.delete>[0]
        options?: Parameters<typeof client.team.destroy.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.team.destroy.delete>[0]
            options?: Parameters<typeof client.team.destroy.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.team.destroy.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeamKey() {
  return ['team', '/team'] as const
}

export function useGetTeam<
  TError = Exclude<Awaited<ReturnType<typeof client.team.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.team.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetTeamKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.team.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeam<
  TError = Exclude<Awaited<ReturnType<typeof client.team.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.team.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetTeamKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.team.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTeamKey() {
  return ['team', '/team', 'PUT'] as const
}

export function usePutTeam<
  TError = Exclude<Awaited<ReturnType<typeof client.team.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.put>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.team.put>[0]; options?: Parameters<typeof client.team.put>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTeamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.team.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.team.put>[0]
        options?: Parameters<typeof client.team.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.team.put>[0]
            options?: Parameters<typeof client.team.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.team.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeamInfoKey(options?: Parameters<typeof client.team.info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/info', keyArgs] as const
}

export function useGetTeamInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.team.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.team.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.team.info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.team.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.team.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.team.info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamInvitesKey(options?: Parameters<typeof client.team.invites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/invites', keyArgs] as const
}

export function useGetTeamInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.team.invites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.invites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.team.invites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamInvitesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.team.invites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team.invites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.team.invites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.invites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.team.invites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamInvitesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.team.invites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team.invites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamMembersTeamIdKey(
  params: Parameters<typeof client.team.members>[0],
  options?: Parameters<ReturnType<typeof client.team.members>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/members/{team_id}', params, keyArgs] as const
}

export function useGetTeamMembersTeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team.members>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team.members>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.team.members>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamMembersTeamIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team.members>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team.members(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamMembersTeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team.members>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team.members>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.team.members>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamMembersTeamIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team.members>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team.members(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTeamRemoveMemberKey() {
  return ['team', '/team/remove_member', 'POST'] as const
}

export function usePostTeamRemoveMember<
  TError = Exclude<Awaited<ReturnType<typeof client.team.remove_member.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.remove_member.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.team.remove_member.post>[0]
      options?: Parameters<typeof client.team.remove_member.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTeamRemoveMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.team.remove_member.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.team.remove_member.post>[0]
        options?: Parameters<typeof client.team.remove_member.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.team.remove_member.post>[0]
            options?: Parameters<typeof client.team.remove_member.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.team.remove_member.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeamSettingsKey(options?: Parameters<typeof client.team.settings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/settings', keyArgs] as const
}

export function useGetTeamSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.team.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.team.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.team.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.team.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.team.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.team.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTeamSettingsKey() {
  return ['team', '/team/settings', 'POST'] as const
}

export function usePostTeamSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.team.settings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.settings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.team.settings.post>[0]
      options?: Parameters<typeof client.team.settings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTeamSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.team.settings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.team.settings.post>[0]
        options?: Parameters<typeof client.team.settings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.team.settings.post>[0]
            options?: Parameters<typeof client.team.settings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.team.settings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeamSubTeamsTeamIdKey(
  params: Parameters<typeof client.team.sub_teams>[0],
  options?: Parameters<ReturnType<typeof client.team.sub_teams>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/sub_teams/{team_id}', params, keyArgs] as const
}

export function useGetTeamSubTeamsTeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team.sub_teams>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team.sub_teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team.sub_teams>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.team.sub_teams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamSubTeamsTeamIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team.sub_teams>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team.sub_teams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamSubTeamsTeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team.sub_teams>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team.sub_teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team.sub_teams>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.team.sub_teams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamSubTeamsTeamIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team.sub_teams>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team.sub_teams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTemplateAddUserTemplateIdKey() {
  return ['template', '/template/add_user/{template_id}', 'POST'] as const
}

export function usePostTemplateAddUserTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.add_user>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.add_user>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.add_user>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.template.add_user>['post']>[0]
        options?: Parameters<ReturnType<typeof client.template.add_user>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplateAddUserTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.add_user>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.template.add_user>['post']>[0]
        options?: Parameters<ReturnType<typeof client.template.add_user>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.template.add_user>['post']>[0]
            options?: Parameters<ReturnType<typeof client.template.add_user>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.template.add_user(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplateCreateKey() {
  return ['template', '/template/create', 'POST'] as const
}

export function usePostTemplateCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.template.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.template.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.template.create.post>[0]
      options?: Parameters<typeof client.template.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplateCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.template.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.template.create.post>[0]
        options?: Parameters<typeof client.template.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.template.create.post>[0]
            options?: Parameters<typeof client.template.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.template.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplateCreateEmbeddedDraftKey() {
  return ['template', '/template/create_embedded_draft', 'POST'] as const
}

export function usePostTemplateCreateEmbeddedDraft<
  TError = Exclude<
    Awaited<ReturnType<typeof client.template.create_embedded_draft.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.template.create_embedded_draft.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.template.create_embedded_draft.post>[0]
      options?: Parameters<typeof client.template.create_embedded_draft.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplateCreateEmbeddedDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.template.create_embedded_draft.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.template.create_embedded_draft.post>[0]
        options?: Parameters<typeof client.template.create_embedded_draft.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.template.create_embedded_draft.post>[0]
            options?: Parameters<typeof client.template.create_embedded_draft.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.template.create_embedded_draft.post(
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

export function getPostTemplateDeleteTemplateIdKey() {
  return ['template', '/template/delete/{template_id}', 'POST'] as const
}

export function usePostTemplateDeleteTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.delete>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.delete>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.template.delete>['post']>[0]
        options?: Parameters<ReturnType<typeof client.template.delete>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplateDeleteTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.delete>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.template.delete>['post']>[0]
        options?: Parameters<ReturnType<typeof client.template.delete>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.template.delete>['post']>[0]
            options?: Parameters<ReturnType<typeof client.template.delete>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.template.delete(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTemplateFilesTemplateIdKey(
  params: Parameters<typeof client.template.files>[0],
  options?: Parameters<ReturnType<typeof client.template.files>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['template', '/template/files/{template_id}', params, keyArgs] as const
}

export function useGetTemplateFilesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.template.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplateFilesTemplateIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.template.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplateFilesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.template.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplateFilesTemplateIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.template.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTemplateFilesAsDataUriTemplateIdKey(
  params: Parameters<typeof client.template.files_as_data_uri>[0],
) {
  return ['template', '/template/files_as_data_uri/{template_id}', params] as const
}

export function useGetTemplateFilesAsDataUriTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_data_uri>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.files_as_data_uri>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.files_as_data_uri>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.template.files_as_data_uri>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplateFilesAsDataUriTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.files_as_data_uri>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.template.files_as_data_uri(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplateFilesAsDataUriTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_data_uri>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.files_as_data_uri>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.files_as_data_uri>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.template.files_as_data_uri>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplateFilesAsDataUriTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.files_as_data_uri>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.template.files_as_data_uri(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTemplateFilesAsFileUrlTemplateIdKey(
  params: Parameters<typeof client.template.files_as_file_url>[0],
  options?: Parameters<ReturnType<typeof client.template.files_as_file_url>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['template', '/template/files_as_file_url/{template_id}', params, keyArgs] as const
}

export function useGetTemplateFilesAsFileUrlTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_file_url>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.files_as_file_url>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.files_as_file_url>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.template.files_as_file_url>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplateFilesAsFileUrlTemplateIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.files_as_file_url>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.template.files_as_file_url(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplateFilesAsFileUrlTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_file_url>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.files_as_file_url>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.files_as_file_url>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.template.files_as_file_url>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplateFilesAsFileUrlTemplateIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.files_as_file_url>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.template.files_as_file_url(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTemplateTemplateIdKey(params: Parameters<typeof client.template>[0]) {
  return ['template', '/template/{template_id}', params] as const
}

export function useGetTemplateTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.template>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.template>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.template>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplateTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.template(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplateTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.template>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.template>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.template>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplateTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.template(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTemplateListKey(options?: Parameters<typeof client.template.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['template', '/template/list', keyArgs] as const
}

export function useGetTemplateList<
  TError = Exclude<Awaited<ReturnType<typeof client.template.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.template.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.template.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplateListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.template.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.template.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplateList<
  TError = Exclude<Awaited<ReturnType<typeof client.template.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.template.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.template.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplateListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.template.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.template.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTemplateRemoveUserTemplateIdKey() {
  return ['template', '/template/remove_user/{template_id}', 'POST'] as const
}

export function usePostTemplateRemoveUserTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.remove_user>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.remove_user>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.remove_user>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.template.remove_user>['post']>[0]
        options?: Parameters<ReturnType<typeof client.template.remove_user>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplateRemoveUserTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.remove_user>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.template.remove_user>['post']>[0]
        options?: Parameters<ReturnType<typeof client.template.remove_user>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.template.remove_user>['post']>[0]
            options?: Parameters<ReturnType<typeof client.template.remove_user>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.template
          .remove_user(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplateUpdateFilesTemplateIdKey() {
  return ['template', '/template/update_files/{template_id}', 'POST'] as const
}

export function usePostTemplateUpdateFilesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.update_files>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.update_files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.update_files>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.template.update_files>['post']>[0]
        options?: Parameters<ReturnType<typeof client.template.update_files>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplateUpdateFilesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.template.update_files>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.template.update_files>['post']>[0]
        options?: Parameters<ReturnType<typeof client.template.update_files>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.template.update_files>['post']>[0]
            options?: Parameters<ReturnType<typeof client.template.update_files>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.template
          .update_files(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUnclaimedDraftCreateKey() {
  return ['unclaimed_draft', '/unclaimed_draft/create', 'POST'] as const
}

export function usePostUnclaimedDraftCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.unclaimed_draft.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.unclaimed_draft.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.unclaimed_draft.create.post>[0]
      options?: Parameters<typeof client.unclaimed_draft.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUnclaimedDraftCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.unclaimed_draft.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.unclaimed_draft.create.post>[0]
        options?: Parameters<typeof client.unclaimed_draft.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.unclaimed_draft.create.post>[0]
            options?: Parameters<typeof client.unclaimed_draft.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.unclaimed_draft.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUnclaimedDraftCreateEmbeddedKey() {
  return ['unclaimed_draft', '/unclaimed_draft/create_embedded', 'POST'] as const
}

export function usePostUnclaimedDraftCreateEmbedded<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unclaimed_draft.create_embedded.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.unclaimed_draft.create_embedded.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.unclaimed_draft.create_embedded.post>[0]
      options?: Parameters<typeof client.unclaimed_draft.create_embedded.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUnclaimedDraftCreateEmbeddedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.unclaimed_draft.create_embedded.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.unclaimed_draft.create_embedded.post>[0]
        options?: Parameters<typeof client.unclaimed_draft.create_embedded.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.unclaimed_draft.create_embedded.post>[0]
            options?: Parameters<typeof client.unclaimed_draft.create_embedded.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.unclaimed_draft.create_embedded.post(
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

export function getPostUnclaimedDraftCreateEmbeddedWithTemplateKey() {
  return ['unclaimed_draft', '/unclaimed_draft/create_embedded_with_template', 'POST'] as const
}

export function usePostUnclaimedDraftCreateEmbeddedWithTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unclaimed_draft.create_embedded_with_template.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.unclaimed_draft.create_embedded_with_template.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.unclaimed_draft.create_embedded_with_template.post>[0]
      options?: Parameters<typeof client.unclaimed_draft.create_embedded_with_template.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUnclaimedDraftCreateEmbeddedWithTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.unclaimed_draft.create_embedded_with_template.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.unclaimed_draft.create_embedded_with_template.post>[0]
        options?: Parameters<typeof client.unclaimed_draft.create_embedded_with_template.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.unclaimed_draft.create_embedded_with_template.post>[0]
            options?: Parameters<
              typeof client.unclaimed_draft.create_embedded_with_template.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.unclaimed_draft.create_embedded_with_template.post(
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

export function getPostUnclaimedDraftEditAndResendSignatureRequestIdKey() {
  return [
    'unclaimed_draft',
    '/unclaimed_draft/edit_and_resend/{signature_request_id}',
    'POST',
  ] as const
}

export function usePostUnclaimedDraftEditAndResendSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.unclaimed_draft.edit_and_resend>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>[0]
        options?: Parameters<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUnclaimedDraftEditAndResendSignatureRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>[0]
        options?: Parameters<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.unclaimed_draft
          .edit_and_resend(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
