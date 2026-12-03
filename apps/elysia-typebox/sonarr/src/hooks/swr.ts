import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getContentKey() {
  return ['content'] as const
}

export function getFeedKey() {
  return ['feed'] as const
}

export function getLoggedoutKey() {
  return ['loggedout'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getLogoutKey() {
  return ['logout'] as const
}

export function getPingKey() {
  return ['ping'] as const
}

export function getResetPasswordKey() {
  return ['reset-password'] as const
}

export function getPathKey() {
  return ['{path}'] as const
}

export function getGetApiKey() {
  return ['api', '/api'] as const
}

export function useGetApi<
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetApiKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.api.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi<
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetApiKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLoginSsoKey(options?: Parameters<typeof client.login.sso.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['login', '/login/sso', keyArgs] as const
}

export function useGetLoginSso<
  TError = Exclude<Awaited<ReturnType<typeof client.login.sso.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.login.sso.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.login.sso.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoginSsoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.login.sso.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.login.sso.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoginSso<
  TError = Exclude<Awaited<ReturnType<typeof client.login.sso.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.login.sso.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.login.sso.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoginSsoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.login.sso.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.login.sso.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLoginKey() {
  return ['login', '/login'] as const
}

export function useGetLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.login.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetLoginKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.login.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetLoginKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLoginKey() {
  return ['login', '/login', 'POST'] as const
}

export function usePostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.login.post>[0]
      options?: Parameters<typeof client.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.login.post>[0]
        options?: Parameters<typeof client.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.login.post>[0]
            options?: Parameters<typeof client.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostResetPasswordRequestKey() {
  return ['reset-password', '/reset-password/request', 'POST'] as const
}

export function usePostResetPasswordRequest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['reset-password']['request']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['reset-password']['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['reset-password']['request']['post']>[0]
      options?: Parameters<(typeof client)['reset-password']['request']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResetPasswordRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['reset-password']['request']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['reset-password']['request']['post']>[0]
        options?: Parameters<(typeof client)['reset-password']['request']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['reset-password']['request']['post']>[0]
            options?: Parameters<(typeof client)['reset-password']['request']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['reset-password'].request.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostResetPasswordKey() {
  return ['reset-password', '/reset-password', 'POST'] as const
}

export function usePostResetPassword<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reset-password']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['reset-password']['post']>[0]
      options?: Parameters<(typeof client)['reset-password']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResetPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['reset-password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['reset-password']['post']>[0]
        options?: Parameters<(typeof client)['reset-password']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['reset-password']['post']>[0]
            options?: Parameters<(typeof client)['reset-password']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['reset-password'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLogoutKey() {
  return ['logout', '/logout'] as const
}

export function useGetLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.logout.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.logout.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogoutKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.logout.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.logout.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogoutKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AutotaggingKey() {
  return ['api', '/api/v3/autotagging'] as const
}

export function useGetApiV3Autotagging<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.autotagging.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.autotagging.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3AutotaggingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.autotagging.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.autotagging.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Autotagging<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.autotagging.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.autotagging.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3AutotaggingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.autotagging.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.autotagging.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AutotaggingKey() {
  return ['api', '/api/v3/autotagging', 'POST'] as const
}

export function usePostApiV3Autotagging<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.autotagging.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.autotagging.post>[0]
      options?: Parameters<typeof client.api.v3.autotagging.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AutotaggingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.autotagging.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.autotagging.post>[0]
        options?: Parameters<typeof client.api.v3.autotagging.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.autotagging.post>[0]
            options?: Parameters<typeof client.api.v3.autotagging.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.autotagging.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AutotaggingIdKey(
  params: Parameters<typeof client.api.v3.autotagging>[0],
) {
  return ['api', '/api/v3/autotagging/{id}', params] as const
}

export function useGetApiV3AutotaggingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.autotagging>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AutotaggingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.autotagging(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AutotaggingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.autotagging>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AutotaggingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.autotagging(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3AutotaggingIdKey() {
  return ['api', '/api/v3/autotagging/{id}', 'PUT'] as const
}

export function usePutApiV3AutotaggingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.autotagging>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.autotagging>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3AutotaggingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.autotagging>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.autotagging>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.autotagging(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AutotaggingIdKey() {
  return ['api', '/api/v3/autotagging/{id}', 'DELETE'] as const
}

export function useDeleteApiV3AutotaggingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.autotagging>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.autotagging>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AutotaggingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.autotagging>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.autotagging>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .autotagging(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AutotaggingSchemaKey() {
  return ['api', '/api/v3/autotagging/schema'] as const
}

export function useGetApiV3AutotaggingSchema<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.autotagging.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AutotaggingSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.autotagging.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AutotaggingSchema<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.autotagging.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AutotaggingSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.autotagging.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3SystemBackupKey() {
  return ['api', '/api/v3/system/backup'] as const
}

export function useGetApiV3SystemBackup<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.backup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.system.backup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.system.backup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3SystemBackupKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.system.backup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.system.backup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3SystemBackup<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.backup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.system.backup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.system.backup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3SystemBackupKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.system.backup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.system.backup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV3SystemBackupIdKey() {
  return ['api', '/api/v3/system/backup/{id}', 'DELETE'] as const
}

export function useDeleteApiV3SystemBackupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.system.backup>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.system.backup>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.system.backup>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3SystemBackupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.system.backup>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.system.backup>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.system.backup>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.system.backup>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.system
          .backup(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3SystemBackupRestoreIdKey() {
  return ['api', '/api/v3/system/backup/restore/{id}', 'POST'] as const
}

export function usePostApiV3SystemBackupRestoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup.restore>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.system.backup.restore>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup.restore>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.system.backup.restore>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.system.backup.restore>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3SystemBackupRestoreIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup.restore>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.system.backup.restore>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.system.backup.restore>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.system.backup.restore>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.system.backup.restore>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.system.backup
          .restore(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3SystemBackupRestoreUploadKey() {
  return ['api', '/api/v3/system/backup/restore/upload', 'POST'] as const
}

export function usePostApiV3SystemBackupRestoreUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.system.backup.restore.upload.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.system.backup.restore.upload.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.system.backup.restore.upload.post>[0]
      options?: Parameters<typeof client.api.v3.system.backup.restore.upload.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3SystemBackupRestoreUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.system.backup.restore.upload.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.system.backup.restore.upload.post>[0]
        options?: Parameters<typeof client.api.v3.system.backup.restore.upload.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.system.backup.restore.upload.post>[0]
            options?: Parameters<typeof client.api.v3.system.backup.restore.upload.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.system.backup.restore.upload.post(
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

export function getGetApiV3BlocklistKey(
  options?: Parameters<typeof client.api.v3.blocklist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/blocklist', keyArgs] as const
}

export function useGetApiV3Blocklist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.blocklist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3BlocklistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.blocklist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Blocklist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.blocklist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3BlocklistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.blocklist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV3BlocklistIdKey() {
  return ['api', '/api/v3/blocklist/{id}', 'DELETE'] as const
}

export function useDeleteApiV3BlocklistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.blocklist>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.blocklist>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.blocklist>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.blocklist>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.blocklist>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3BlocklistIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.blocklist>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.blocklist>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.blocklist>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.blocklist>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.blocklist>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.blocklist(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3BlocklistBulkKey() {
  return ['api', '/api/v3/blocklist/bulk', 'DELETE'] as const
}

export function useDeleteApiV3BlocklistBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.blocklist.bulk.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.blocklist.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.blocklist.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.blocklist.bulk.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3BlocklistBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.blocklist.bulk.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.blocklist.bulk.delete>[0]
        options?: Parameters<typeof client.api.v3.blocklist.bulk.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.blocklist.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.blocklist.bulk.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.blocklist.bulk.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3CalendarKey(options?: Parameters<typeof client.api.v3.calendar.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/calendar', keyArgs] as const
}

export function useGetApiV3Calendar<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.calendar.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.calendar.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.calendar.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3CalendarKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.calendar.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.calendar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Calendar<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.calendar.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.calendar.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.calendar.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3CalendarKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.calendar.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.calendar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3CalendarIdKey(params: Parameters<typeof client.api.v3.calendar>[0]) {
  return ['api', '/api/v3/calendar/{id}', params] as const
}

export function useGetApiV3CalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.calendar>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.calendar>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.calendar>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.calendar>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3CalendarIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.calendar>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.calendar(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3CalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.calendar>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.calendar>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.calendar>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.calendar>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3CalendarIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.calendar>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.calendar(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFeedV3CalendarSonarrIcsKey(
  options?: Parameters<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feed', '/feed/v3/calendar/sonarr.ics', keyArgs] as const
}

export function useGetFeedV3CalendarSonarrIcs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeedV3CalendarSonarrIcsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.feed.v3.calendar['sonarr.ics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFeedV3CalendarSonarrIcs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeedV3CalendarSonarrIcsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.feed.v3.calendar)['sonarr.ics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.feed.v3.calendar['sonarr.ics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3CommandKey() {
  return ['api', '/api/v3/command'] as const
}

export function useGetApiV3Command<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.command.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.command.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.command.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3CommandKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.command.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.command.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Command<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.command.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.command.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.command.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3CommandKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.command.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.command.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3CommandKey() {
  return ['api', '/api/v3/command', 'POST'] as const
}

export function usePostApiV3Command<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.command.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.command.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.command.post>[0]
      options?: Parameters<typeof client.api.v3.command.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3CommandKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.command.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.command.post>[0]
        options?: Parameters<typeof client.api.v3.command.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.command.post>[0]
            options?: Parameters<typeof client.api.v3.command.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.command.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3CommandIdKey(params: Parameters<typeof client.api.v3.command>[0]) {
  return ['api', '/api/v3/command/{id}', params] as const
}

export function useGetApiV3CommandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.command>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.command>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3CommandIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.command(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3CommandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.command>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.command>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3CommandIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.command(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV3CommandIdKey() {
  return ['api', '/api/v3/command/{id}', 'DELETE'] as const
}

export function useDeleteApiV3CommandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.command>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.command>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.command>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3CommandIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.command>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.command>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.command>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.command>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.command(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3CustomfilterKey() {
  return ['api', '/api/v3/customfilter'] as const
}

export function useGetApiV3Customfilter<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customfilter.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.customfilter.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.customfilter.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3CustomfilterKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.customfilter.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.customfilter.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Customfilter<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customfilter.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.customfilter.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.customfilter.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3CustomfilterKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.customfilter.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.customfilter.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3CustomfilterKey() {
  return ['api', '/api/v3/customfilter', 'POST'] as const
}

export function usePostApiV3Customfilter<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customfilter.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.customfilter.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.customfilter.post>[0]
      options?: Parameters<typeof client.api.v3.customfilter.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3CustomfilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.customfilter.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.customfilter.post>[0]
        options?: Parameters<typeof client.api.v3.customfilter.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.customfilter.post>[0]
            options?: Parameters<typeof client.api.v3.customfilter.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.customfilter.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3CustomfilterIdKey(
  params: Parameters<typeof client.api.v3.customfilter>[0],
) {
  return ['api', '/api/v3/customfilter/{id}', params] as const
}

export function useGetApiV3CustomfilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.customfilter>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3CustomfilterIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.customfilter(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3CustomfilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.customfilter>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3CustomfilterIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.customfilter(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3CustomfilterIdKey() {
  return ['api', '/api/v3/customfilter/{id}', 'PUT'] as const
}

export function usePutApiV3CustomfilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.customfilter>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.customfilter>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3CustomfilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.customfilter>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.customfilter>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.customfilter(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3CustomfilterIdKey() {
  return ['api', '/api/v3/customfilter/{id}', 'DELETE'] as const
}

export function useDeleteApiV3CustomfilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.customfilter>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.customfilter>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3CustomfilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.customfilter>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.customfilter>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .customfilter(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3CustomformatKey() {
  return ['api', '/api/v3/customformat'] as const
}

export function useGetApiV3Customformat<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.customformat.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.customformat.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3CustomformatKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.customformat.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.customformat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Customformat<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.customformat.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.customformat.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3CustomformatKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.customformat.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.customformat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3CustomformatKey() {
  return ['api', '/api/v3/customformat', 'POST'] as const
}

export function usePostApiV3Customformat<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.customformat.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.customformat.post>[0]
      options?: Parameters<typeof client.api.v3.customformat.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3CustomformatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.customformat.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.customformat.post>[0]
        options?: Parameters<typeof client.api.v3.customformat.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.customformat.post>[0]
            options?: Parameters<typeof client.api.v3.customformat.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.customformat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3CustomformatIdKey(
  params: Parameters<typeof client.api.v3.customformat>[0],
) {
  return ['api', '/api/v3/customformat/{id}', params] as const
}

export function useGetApiV3CustomformatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.customformat>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.customformat>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3CustomformatIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.customformat(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3CustomformatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.customformat>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.customformat>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3CustomformatIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.customformat(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3CustomformatIdKey() {
  return ['api', '/api/v3/customformat/{id}', 'PUT'] as const
}

export function usePutApiV3CustomformatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.customformat>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.customformat>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.customformat>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3CustomformatIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.customformat>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.customformat>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.customformat>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.customformat>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.customformat(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3CustomformatIdKey() {
  return ['api', '/api/v3/customformat/{id}', 'DELETE'] as const
}

export function useDeleteApiV3CustomformatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.customformat>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.customformat>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.customformat>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3CustomformatIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.customformat>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.customformat>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.customformat>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.customformat>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .customformat(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV3CustomformatBulkKey() {
  return ['api', '/api/v3/customformat/bulk', 'PUT'] as const
}

export function usePutApiV3CustomformatBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.bulk.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.customformat.bulk.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.customformat.bulk.put>[0]
      options?: Parameters<typeof client.api.v3.customformat.bulk.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3CustomformatBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.customformat.bulk.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.customformat.bulk.put>[0]
        options?: Parameters<typeof client.api.v3.customformat.bulk.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.customformat.bulk.put>[0]
            options?: Parameters<typeof client.api.v3.customformat.bulk.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.customformat.bulk.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3CustomformatBulkKey() {
  return ['api', '/api/v3/customformat/bulk', 'DELETE'] as const
}

export function useDeleteApiV3CustomformatBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.customformat.bulk.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.customformat.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.customformat.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.customformat.bulk.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3CustomformatBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.customformat.bulk.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.customformat.bulk.delete>[0]
        options?: Parameters<typeof client.api.v3.customformat.bulk.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.customformat.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.customformat.bulk.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.customformat.bulk.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3CustomformatSchemaKey() {
  return ['api', '/api/v3/customformat/schema'] as const
}

export function useGetApiV3CustomformatSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.customformat.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3CustomformatSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.customformat.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3CustomformatSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.customformat.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3CustomformatSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.customformat.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3WantedCutoffKey(
  options?: Parameters<typeof client.api.v3.wanted.cutoff.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/wanted/cutoff', keyArgs] as const
}

export function useGetApiV3WantedCutoff<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.wanted.cutoff.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3WantedCutoffKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.wanted.cutoff.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3WantedCutoff<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.wanted.cutoff.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3WantedCutoffKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.wanted.cutoff.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3WantedCutoffIdKey(
  params: Parameters<typeof client.api.v3.wanted.cutoff>[0],
) {
  return ['api', '/api/v3/wanted/cutoff/{id}', params] as const
}

export function useGetApiV3WantedCutoffId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.cutoff>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.wanted.cutoff>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.cutoff>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.wanted.cutoff>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3WantedCutoffIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.cutoff>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.wanted.cutoff(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3WantedCutoffId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.cutoff>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.wanted.cutoff>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.cutoff>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.wanted.cutoff>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3WantedCutoffIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.cutoff>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.wanted.cutoff(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3DelayprofileKey() {
  return ['api', '/api/v3/delayprofile'] as const
}

export function useGetApiV3Delayprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.delayprofile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3DelayprofileKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.delayprofile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Delayprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.delayprofile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3DelayprofileKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.delayprofile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3DelayprofileKey() {
  return ['api', '/api/v3/delayprofile', 'POST'] as const
}

export function usePostApiV3Delayprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.delayprofile.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.delayprofile.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.delayprofile.post>[0]
      options?: Parameters<typeof client.api.v3.delayprofile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3DelayprofileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.delayprofile.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.delayprofile.post>[0]
        options?: Parameters<typeof client.api.v3.delayprofile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.delayprofile.post>[0]
            options?: Parameters<typeof client.api.v3.delayprofile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.delayprofile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3DelayprofileIdKey(
  params: Parameters<typeof client.api.v3.delayprofile>[0],
) {
  return ['api', '/api/v3/delayprofile/{id}', params] as const
}

export function useGetApiV3DelayprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.delayprofile>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3DelayprofileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.delayprofile(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3DelayprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.delayprofile>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3DelayprofileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.delayprofile(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3DelayprofileIdKey() {
  return ['api', '/api/v3/delayprofile/{id}', 'PUT'] as const
}

export function usePutApiV3DelayprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.delayprofile>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.delayprofile>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3DelayprofileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.delayprofile>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.delayprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.delayprofile(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3DelayprofileIdKey() {
  return ['api', '/api/v3/delayprofile/{id}', 'DELETE'] as const
}

export function useDeleteApiV3DelayprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.delayprofile>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3DelayprofileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .delayprofile(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV3DelayprofileReorderIdKey() {
  return ['api', '/api/v3/delayprofile/reorder/{id}', 'PUT'] as const
}

export function usePutApiV3DelayprofileReorderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.delayprofile.reorder>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3DelayprofileReorderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.delayprofile
          .reorder(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3DiskspaceKey() {
  return ['api', '/api/v3/diskspace'] as const
}

export function useGetApiV3Diskspace<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.diskspace.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3DiskspaceKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.diskspace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Diskspace<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.diskspace.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3DiskspaceKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.diskspace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3DownloadclientKey() {
  return ['api', '/api/v3/downloadclient'] as const
}

export function useGetApiV3Downloadclient<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.downloadclient.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3DownloadclientKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.downloadclient.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Downloadclient<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.downloadclient.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3DownloadclientKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.downloadclient.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3DownloadclientKey() {
  return ['api', '/api/v3/downloadclient', 'POST'] as const
}

export function usePostApiV3Downloadclient<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.downloadclient.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.downloadclient.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.downloadclient.post>[0]
      options?: Parameters<typeof client.api.v3.downloadclient.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3DownloadclientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.downloadclient.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.downloadclient.post>[0]
        options?: Parameters<typeof client.api.v3.downloadclient.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.downloadclient.post>[0]
            options?: Parameters<typeof client.api.v3.downloadclient.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.downloadclient.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3DownloadclientIdKey(
  params: Parameters<typeof client.api.v3.downloadclient>[0],
) {
  return ['api', '/api/v3/downloadclient/{id}', params] as const
}

export function useGetApiV3DownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.downloadclient>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3DownloadclientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.downloadclient(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3DownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.downloadclient>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3DownloadclientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.downloadclient(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3DownloadclientIdKey() {
  return ['api', '/api/v3/downloadclient/{id}', 'PUT'] as const
}

export function usePutApiV3DownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.downloadclient>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.downloadclient>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3DownloadclientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.downloadclient>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.downloadclient>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .downloadclient(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3DownloadclientIdKey() {
  return ['api', '/api/v3/downloadclient/{id}', 'DELETE'] as const
}

export function useDeleteApiV3DownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.downloadclient>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3DownloadclientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .downloadclient(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV3DownloadclientBulkKey() {
  return ['api', '/api/v3/downloadclient/bulk', 'PUT'] as const
}

export function usePutApiV3DownloadclientBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.downloadclient.bulk.put>[0]
      options?: Parameters<typeof client.api.v3.downloadclient.bulk.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3DownloadclientBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.downloadclient.bulk.put>[0]
        options?: Parameters<typeof client.api.v3.downloadclient.bulk.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.downloadclient.bulk.put>[0]
            options?: Parameters<typeof client.api.v3.downloadclient.bulk.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.downloadclient.bulk.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3DownloadclientBulkKey() {
  return ['api', '/api/v3/downloadclient/bulk', 'DELETE'] as const
}

export function useDeleteApiV3DownloadclientBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.downloadclient.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.downloadclient.bulk.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3DownloadclientBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.downloadclient.bulk.delete>[0]
        options?: Parameters<typeof client.api.v3.downloadclient.bulk.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.downloadclient.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.downloadclient.bulk.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.downloadclient.bulk.delete(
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

export function getGetApiV3DownloadclientSchemaKey() {
  return ['api', '/api/v3/downloadclient/schema'] as const
}

export function useGetApiV3DownloadclientSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.downloadclient.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3DownloadclientSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.downloadclient.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3DownloadclientSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.downloadclient.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3DownloadclientSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.downloadclient.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3DownloadclientTestKey() {
  return ['api', '/api/v3/downloadclient/test', 'POST'] as const
}

export function usePostApiV3DownloadclientTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.test.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.downloadclient.test.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.downloadclient.test.post>[0]
      options?: Parameters<typeof client.api.v3.downloadclient.test.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3DownloadclientTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.downloadclient.test.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.downloadclient.test.post>[0]
        options?: Parameters<typeof client.api.v3.downloadclient.test.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.downloadclient.test.post>[0]
            options?: Parameters<typeof client.api.v3.downloadclient.test.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.downloadclient.test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3DownloadclientTestallKey() {
  return ['api', '/api/v3/downloadclient/testall', 'POST'] as const
}

export function usePostApiV3DownloadclientTestall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.testall.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.downloadclient.testall.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.downloadclient.testall.post>[0]
      options?: Parameters<typeof client.api.v3.downloadclient.testall.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3DownloadclientTestallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.downloadclient.testall.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.downloadclient.testall.post>[0]
        options?: Parameters<typeof client.api.v3.downloadclient.testall.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.downloadclient.testall.post>[0]
            options?: Parameters<typeof client.api.v3.downloadclient.testall.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.downloadclient.testall.post(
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

export function getPostApiV3DownloadclientActionNameKey() {
  return ['api', '/api/v3/downloadclient/action/{name}', 'POST'] as const
}

export function usePostApiV3DownloadclientActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient.action>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.downloadclient.action>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient.action>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.downloadclient.action>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.downloadclient.action>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3DownloadclientActionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient.action>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.downloadclient.action>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.downloadclient.action>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.downloadclient.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.downloadclient.action>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.downloadclient
          .action(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3ConfigDownloadclientKey() {
  return ['api', '/api/v3/config/downloadclient'] as const
}

export function useGetApiV3ConfigDownloadclient<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.downloadclient.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigDownloadclientKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.downloadclient.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ConfigDownloadclient<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.downloadclient.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigDownloadclientKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.downloadclient.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3ConfigDownloadclientIdKey(
  params: Parameters<typeof client.api.v3.config.downloadclient>[0],
) {
  return ['api', '/api/v3/config/downloadclient/{id}', params] as const
}

export function useGetApiV3ConfigDownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.downloadclient>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigDownloadclientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.downloadclient(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ConfigDownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.downloadclient>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigDownloadclientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.downloadclient(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3ConfigDownloadclientIdKey() {
  return ['api', '/api/v3/config/downloadclient/{id}', 'PUT'] as const
}

export function usePutApiV3ConfigDownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.downloadclient>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3ConfigDownloadclientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.config
          .downloadclient(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3EpisodeKey(options?: Parameters<typeof client.api.v3.episode.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/episode', keyArgs] as const
}

export function useGetApiV3Episode<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.episode.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.episode.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.episode.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3EpisodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.episode.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.episode.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Episode<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.episode.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.episode.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.episode.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3EpisodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.episode.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.episode.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3EpisodeIdKey(params: Parameters<typeof client.api.v3.episode>[0]) {
  return ['api', '/api/v3/episode/{id}', params] as const
}

export function useGetApiV3EpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.episode>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.episode>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3EpisodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.episode(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3EpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.episode>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.episode>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3EpisodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.episode(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3EpisodeIdKey() {
  return ['api', '/api/v3/episode/{id}', 'PUT'] as const
}

export function usePutApiV3EpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.episode>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.episode>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.episode>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3EpisodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.episode>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.episode>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.episode>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.episode>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.episode>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.episode(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV3EpisodeMonitorKey() {
  return ['api', '/api/v3/episode/monitor', 'PUT'] as const
}

export function usePutApiV3EpisodeMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.episode.monitor.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.episode.monitor.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.episode.monitor.put>[0]
      options?: Parameters<typeof client.api.v3.episode.monitor.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3EpisodeMonitorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.episode.monitor.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.episode.monitor.put>[0]
        options?: Parameters<typeof client.api.v3.episode.monitor.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.episode.monitor.put>[0]
            options?: Parameters<typeof client.api.v3.episode.monitor.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.episode.monitor.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3EpisodefileKey(
  options?: Parameters<typeof client.api.v3.episodefile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/episodefile', keyArgs] as const
}

export function useGetApiV3Episodefile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.episodefile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.episodefile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.episodefile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3EpisodefileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.episodefile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.episodefile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Episodefile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.episodefile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.episodefile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.episodefile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3EpisodefileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.episodefile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.episodefile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3EpisodefileIdKey(
  params: Parameters<typeof client.api.v3.episodefile>[0],
) {
  return ['api', '/api/v3/episodefile/{id}', params] as const
}

export function useGetApiV3EpisodefileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.episodefile>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.episodefile>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3EpisodefileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.episodefile(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3EpisodefileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.episodefile>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.episodefile>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3EpisodefileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.episodefile(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3EpisodefileIdKey() {
  return ['api', '/api/v3/episodefile/{id}', 'PUT'] as const
}

export function usePutApiV3EpisodefileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.episodefile>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.episodefile>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.episodefile>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3EpisodefileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.episodefile>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.episodefile>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.episodefile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.episodefile>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.episodefile(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3EpisodefileIdKey() {
  return ['api', '/api/v3/episodefile/{id}', 'DELETE'] as const
}

export function useDeleteApiV3EpisodefileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.episodefile>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.episodefile>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.episodefile>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3EpisodefileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.episodefile>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.episodefile>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.episodefile>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.episodefile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.episodefile>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .episodefile(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV3EpisodefileEditorKey() {
  return ['api', '/api/v3/episodefile/editor', 'PUT'] as const
}

export function usePutApiV3EpisodefileEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.episodefile.editor.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.episodefile.editor.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.episodefile.editor.put>[0]
      options?: Parameters<typeof client.api.v3.episodefile.editor.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3EpisodefileEditorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.episodefile.editor.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.episodefile.editor.put>[0]
        options?: Parameters<typeof client.api.v3.episodefile.editor.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.episodefile.editor.put>[0]
            options?: Parameters<typeof client.api.v3.episodefile.editor.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.episodefile.editor.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV3EpisodefileBulkKey() {
  return ['api', '/api/v3/episodefile/bulk', 'PUT'] as const
}

export function usePutApiV3EpisodefileBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.episodefile.bulk.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.episodefile.bulk.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.episodefile.bulk.put>[0]
      options?: Parameters<typeof client.api.v3.episodefile.bulk.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3EpisodefileBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.episodefile.bulk.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.episodefile.bulk.put>[0]
        options?: Parameters<typeof client.api.v3.episodefile.bulk.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.episodefile.bulk.put>[0]
            options?: Parameters<typeof client.api.v3.episodefile.bulk.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.episodefile.bulk.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3EpisodefileBulkKey() {
  return ['api', '/api/v3/episodefile/bulk', 'DELETE'] as const
}

export function useDeleteApiV3EpisodefileBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.episodefile.bulk.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.episodefile.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.episodefile.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.episodefile.bulk.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3EpisodefileBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.episodefile.bulk.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.episodefile.bulk.delete>[0]
        options?: Parameters<typeof client.api.v3.episodefile.bulk.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.episodefile.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.episodefile.bulk.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.episodefile.bulk.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3FilesystemKey(
  options?: Parameters<typeof client.api.v3.filesystem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/filesystem', keyArgs] as const
}

export function useGetApiV3Filesystem<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.filesystem.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.filesystem.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.filesystem.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3FilesystemKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.filesystem.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.filesystem.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Filesystem<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.filesystem.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.filesystem.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.filesystem.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3FilesystemKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.filesystem.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.filesystem.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3FilesystemTypeKey(
  options?: Parameters<typeof client.api.v3.filesystem.type.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/filesystem/type', keyArgs] as const
}

export function useGetApiV3FilesystemType<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.filesystem.type.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3FilesystemTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.filesystem.type.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3FilesystemType<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.filesystem.type.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3FilesystemTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.filesystem.type.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3FilesystemMediafilesKey(
  options?: Parameters<typeof client.api.v3.filesystem.mediafiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/filesystem/mediafiles', keyArgs] as const
}

export function useGetApiV3FilesystemMediafiles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.filesystem.mediafiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3FilesystemMediafilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.filesystem.mediafiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3FilesystemMediafiles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.filesystem.mediafiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3FilesystemMediafilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.filesystem.mediafiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3HealthKey() {
  return ['api', '/api/v3/health'] as const
}

export function useGetApiV3Health<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Health<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3HistoryKey(options?: Parameters<typeof client.api.v3.history.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/history', keyArgs] as const
}

export function useGetApiV3History<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.history.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3HistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.history.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3History<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.history.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3HistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.history.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3HistorySinceKey(
  options?: Parameters<typeof client.api.v3.history.since.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/history/since', keyArgs] as const
}

export function useGetApiV3HistorySince<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.since.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.history.since.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.history.since.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3HistorySinceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.history.since.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.history.since.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3HistorySince<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.since.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.history.since.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.history.since.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3HistorySinceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.history.since.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.history.since.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3HistorySeriesKey(
  options?: Parameters<typeof client.api.v3.history.series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/history/series', keyArgs] as const
}

export function useGetApiV3HistorySeries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.series.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.history.series.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.history.series.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3HistorySeriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.history.series.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.history.series.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3HistorySeries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.series.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.history.series.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.history.series.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3HistorySeriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.history.series.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.history.series.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3HistoryFailedIdKey() {
  return ['api', '/api/v3/history/failed/{id}', 'POST'] as const
}

export function usePostApiV3HistoryFailedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.history.failed>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.history.failed>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.history.failed>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.history.failed>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.history.failed>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3HistoryFailedIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.history.failed>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.history.failed>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.history.failed>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.history.failed>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.history.failed>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.history
          .failed(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3ConfigHostKey() {
  return ['api', '/api/v3/config/host'] as const
}

export function useGetApiV3ConfigHost<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.host.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.config.host.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.host.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3ConfigHostKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.config.host.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.host.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ConfigHost<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.host.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.config.host.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.host.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3ConfigHostKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.config.host.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.host.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3ConfigHostIdKey(
  params: Parameters<typeof client.api.v3.config.host>[0],
) {
  return ['api', '/api/v3/config/host/{id}', params] as const
}

export function useGetApiV3ConfigHostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.host>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.config.host>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigHostIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.host(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ConfigHostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.host>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.config.host>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigHostIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.host(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3ConfigHostIdKey() {
  return ['api', '/api/v3/config/host/{id}', 'PUT'] as const
}

export function usePutApiV3ConfigHostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.host>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.config.host>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.config.host>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3ConfigHostIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.config.host>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.config.host>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.config.host>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.config.host>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.config.host(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3ImportlistKey() {
  return ['api', '/api/v3/importlist'] as const
}

export function useGetApiV3Importlist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.importlist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.importlist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3ImportlistKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.importlist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.importlist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Importlist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.importlist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.importlist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3ImportlistKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.importlist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.importlist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3ImportlistKey() {
  return ['api', '/api/v3/importlist', 'POST'] as const
}

export function usePostApiV3Importlist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.importlist.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.importlist.post>[0]
      options?: Parameters<typeof client.api.v3.importlist.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3ImportlistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.importlist.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.importlist.post>[0]
        options?: Parameters<typeof client.api.v3.importlist.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.importlist.post>[0]
            options?: Parameters<typeof client.api.v3.importlist.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.importlist.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3ImportlistIdKey(params: Parameters<typeof client.api.v3.importlist>[0]) {
  return ['api', '/api/v3/importlist/{id}', params] as const
}

export function useGetApiV3ImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.importlist>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.importlist>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ImportlistIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.importlist(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.importlist>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.importlist>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ImportlistIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.importlist(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3ImportlistIdKey() {
  return ['api', '/api/v3/importlist/{id}', 'PUT'] as const
}

export function usePutApiV3ImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.importlist>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.importlist>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.importlist>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3ImportlistIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.importlist>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.importlist>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.importlist>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.importlist>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.importlist(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3ImportlistIdKey() {
  return ['api', '/api/v3/importlist/{id}', 'DELETE'] as const
}

export function useDeleteApiV3ImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.importlist>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.importlist>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.importlist>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3ImportlistIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.importlist>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.importlist>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.importlist>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.importlist>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.importlist(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV3ImportlistBulkKey() {
  return ['api', '/api/v3/importlist/bulk', 'PUT'] as const
}

export function usePutApiV3ImportlistBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.bulk.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.importlist.bulk.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.importlist.bulk.put>[0]
      options?: Parameters<typeof client.api.v3.importlist.bulk.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3ImportlistBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.importlist.bulk.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.importlist.bulk.put>[0]
        options?: Parameters<typeof client.api.v3.importlist.bulk.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.importlist.bulk.put>[0]
            options?: Parameters<typeof client.api.v3.importlist.bulk.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.importlist.bulk.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3ImportlistBulkKey() {
  return ['api', '/api/v3/importlist/bulk', 'DELETE'] as const
}

export function useDeleteApiV3ImportlistBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.bulk.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlist.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.importlist.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.importlist.bulk.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3ImportlistBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.importlist.bulk.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.importlist.bulk.delete>[0]
        options?: Parameters<typeof client.api.v3.importlist.bulk.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.importlist.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.importlist.bulk.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.importlist.bulk.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3ImportlistSchemaKey() {
  return ['api', '/api/v3/importlist/schema'] as const
}

export function useGetApiV3ImportlistSchema<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.importlist.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ImportlistSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.importlist.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ImportlistSchema<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.importlist.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ImportlistSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.importlist.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3ImportlistTestKey() {
  return ['api', '/api/v3/importlist/test', 'POST'] as const
}

export function usePostApiV3ImportlistTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.test.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlist.test.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.importlist.test.post>[0]
      options?: Parameters<typeof client.api.v3.importlist.test.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3ImportlistTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.importlist.test.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.importlist.test.post>[0]
        options?: Parameters<typeof client.api.v3.importlist.test.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.importlist.test.post>[0]
            options?: Parameters<typeof client.api.v3.importlist.test.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.importlist.test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3ImportlistTestallKey() {
  return ['api', '/api/v3/importlist/testall', 'POST'] as const
}

export function usePostApiV3ImportlistTestall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlist.testall.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlist.testall.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.importlist.testall.post>[0]
      options?: Parameters<typeof client.api.v3.importlist.testall.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3ImportlistTestallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.importlist.testall.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.importlist.testall.post>[0]
        options?: Parameters<typeof client.api.v3.importlist.testall.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.importlist.testall.post>[0]
            options?: Parameters<typeof client.api.v3.importlist.testall.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.importlist.testall.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3ImportlistActionNameKey() {
  return ['api', '/api/v3/importlist/action/{name}', 'POST'] as const
}

export function usePostApiV3ImportlistActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist.action>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.importlist.action>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist.action>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.importlist.action>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.importlist.action>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3ImportlistActionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist.action>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.importlist.action>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.importlist.action>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.importlist.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.importlist.action>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.importlist
          .action(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3ConfigImportlistKey() {
  return ['api', '/api/v3/config/importlist'] as const
}

export function useGetApiV3ConfigImportlist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.importlist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigImportlistKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.importlist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ConfigImportlist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.importlist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigImportlistKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.importlist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3ConfigImportlistIdKey(
  params: Parameters<typeof client.api.v3.config.importlist>[0],
) {
  return ['api', '/api/v3/config/importlist/{id}', params] as const
}

export function useGetApiV3ConfigImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.importlist>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.config.importlist>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigImportlistIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.importlist(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ConfigImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.importlist>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.config.importlist>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigImportlistIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.importlist(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3ConfigImportlistIdKey() {
  return ['api', '/api/v3/config/importlist/{id}', 'PUT'] as const
}

export function usePutApiV3ConfigImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.importlist>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.config.importlist>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.config.importlist>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3ConfigImportlistIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.config.importlist>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.config.importlist>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.config.importlist>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.config.importlist>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.config
          .importlist(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3ImportlistexclusionKey() {
  return ['api', '/api/v3/importlistexclusion'] as const
}

export function useGetApiV3Importlistexclusion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlistexclusion.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlistexclusion.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.importlistexclusion.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ImportlistexclusionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.importlistexclusion.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.importlistexclusion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Importlistexclusion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlistexclusion.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlistexclusion.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.importlistexclusion.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ImportlistexclusionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.importlistexclusion.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.importlistexclusion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3ImportlistexclusionKey() {
  return ['api', '/api/v3/importlistexclusion', 'POST'] as const
}

export function usePostApiV3Importlistexclusion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlistexclusion.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlistexclusion.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.importlistexclusion.post>[0]
      options?: Parameters<typeof client.api.v3.importlistexclusion.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3ImportlistexclusionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.importlistexclusion.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.importlistexclusion.post>[0]
        options?: Parameters<typeof client.api.v3.importlistexclusion.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.importlistexclusion.post>[0]
            options?: Parameters<typeof client.api.v3.importlistexclusion.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.importlistexclusion.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3ImportlistexclusionPagedKey(
  options?: Parameters<typeof client.api.v3.importlistexclusion.paged.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/importlistexclusion/paged', keyArgs] as const
}

export function useGetApiV3ImportlistexclusionPaged<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlistexclusion.paged.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlistexclusion.paged.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.importlistexclusion.paged.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ImportlistexclusionPagedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.importlistexclusion.paged.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.importlistexclusion.paged.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ImportlistexclusionPaged<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlistexclusion.paged.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlistexclusion.paged.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.importlistexclusion.paged.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ImportlistexclusionPagedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.importlistexclusion.paged.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.importlistexclusion.paged.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3ImportlistexclusionIdKey(
  params: Parameters<typeof client.api.v3.importlistexclusion>[0],
) {
  return ['api', '/api/v3/importlistexclusion/{id}', params] as const
}

export function useGetApiV3ImportlistexclusionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.importlistexclusion>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ImportlistexclusionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.importlistexclusion(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ImportlistexclusionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.importlistexclusion>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ImportlistexclusionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.importlistexclusion(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3ImportlistexclusionIdKey() {
  return ['api', '/api/v3/importlistexclusion/{id}', 'PUT'] as const
}

export function usePutApiV3ImportlistexclusionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.importlistexclusion>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3ImportlistexclusionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .importlistexclusion(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3ImportlistexclusionIdKey() {
  return ['api', '/api/v3/importlistexclusion/{id}', 'DELETE'] as const
}

export function useDeleteApiV3ImportlistexclusionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.importlistexclusion>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3ImportlistexclusionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.importlistexclusion>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .importlistexclusion(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3ImportlistexclusionBulkKey() {
  return ['api', '/api/v3/importlistexclusion/bulk', 'DELETE'] as const
}

export function useDeleteApiV3ImportlistexclusionBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlistexclusion.bulk.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlistexclusion.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.importlistexclusion.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.importlistexclusion.bulk.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3ImportlistexclusionBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.importlistexclusion.bulk.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.importlistexclusion.bulk.delete>[0]
        options?: Parameters<typeof client.api.v3.importlistexclusion.bulk.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.importlistexclusion.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.importlistexclusion.bulk.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.importlistexclusion.bulk.delete(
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

export function getGetApiV3IndexerKey() {
  return ['api', '/api/v3/indexer'] as const
}

export function useGetApiV3Indexer<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.indexer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3IndexerKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.indexer.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.indexer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Indexer<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.indexer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3IndexerKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.indexer.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.indexer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3IndexerKey() {
  return ['api', '/api/v3/indexer', 'POST'] as const
}

export function usePostApiV3Indexer<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.indexer.post>[0]
      options?: Parameters<typeof client.api.v3.indexer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3IndexerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.indexer.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.indexer.post>[0]
        options?: Parameters<typeof client.api.v3.indexer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.indexer.post>[0]
            options?: Parameters<typeof client.api.v3.indexer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.indexer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3IndexerIdKey(params: Parameters<typeof client.api.v3.indexer>[0]) {
  return ['api', '/api/v3/indexer/{id}', params] as const
}

export function useGetApiV3IndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.indexer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.indexer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3IndexerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.indexer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3IndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.indexer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.indexer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3IndexerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.indexer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3IndexerIdKey() {
  return ['api', '/api/v3/indexer/{id}', 'PUT'] as const
}

export function usePutApiV3IndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.indexer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.indexer>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.indexer>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3IndexerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.indexer>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.indexer>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.indexer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.indexer>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.indexer(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3IndexerIdKey() {
  return ['api', '/api/v3/indexer/{id}', 'DELETE'] as const
}

export function useDeleteApiV3IndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.indexer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.indexer>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.indexer>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3IndexerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.indexer>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.indexer>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.indexer>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.indexer>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.indexer(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV3IndexerBulkKey() {
  return ['api', '/api/v3/indexer/bulk', 'PUT'] as const
}

export function usePutApiV3IndexerBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.indexer.bulk.put>[0]
      options?: Parameters<typeof client.api.v3.indexer.bulk.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3IndexerBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.indexer.bulk.put>[0]
        options?: Parameters<typeof client.api.v3.indexer.bulk.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.indexer.bulk.put>[0]
            options?: Parameters<typeof client.api.v3.indexer.bulk.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.indexer.bulk.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3IndexerBulkKey() {
  return ['api', '/api/v3/indexer/bulk', 'DELETE'] as const
}

export function useDeleteApiV3IndexerBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.indexer.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.indexer.bulk.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3IndexerBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.indexer.bulk.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.indexer.bulk.delete>[0]
        options?: Parameters<typeof client.api.v3.indexer.bulk.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.indexer.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.indexer.bulk.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.indexer.bulk.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3IndexerSchemaKey() {
  return ['api', '/api/v3/indexer/schema'] as const
}

export function useGetApiV3IndexerSchema<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.indexer.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3IndexerSchemaKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.indexer.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3IndexerSchema<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.indexer.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3IndexerSchemaKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.indexer.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3IndexerTestKey() {
  return ['api', '/api/v3/indexer/test', 'POST'] as const
}

export function usePostApiV3IndexerTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.test.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.test.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.indexer.test.post>[0]
      options?: Parameters<typeof client.api.v3.indexer.test.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3IndexerTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.indexer.test.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.indexer.test.post>[0]
        options?: Parameters<typeof client.api.v3.indexer.test.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.indexer.test.post>[0]
            options?: Parameters<typeof client.api.v3.indexer.test.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.indexer.test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3IndexerTestallKey() {
  return ['api', '/api/v3/indexer/testall', 'POST'] as const
}

export function usePostApiV3IndexerTestall<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.testall.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.indexer.testall.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.indexer.testall.post>[0]
      options?: Parameters<typeof client.api.v3.indexer.testall.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3IndexerTestallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.indexer.testall.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.indexer.testall.post>[0]
        options?: Parameters<typeof client.api.v3.indexer.testall.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.indexer.testall.post>[0]
            options?: Parameters<typeof client.api.v3.indexer.testall.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.indexer.testall.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3IndexerActionNameKey() {
  return ['api', '/api/v3/indexer/action/{name}', 'POST'] as const
}

export function usePostApiV3IndexerActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer.action>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.indexer.action>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer.action>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.indexer.action>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.indexer.action>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3IndexerActionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer.action>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.indexer.action>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.indexer.action>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.indexer.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.indexer.action>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.indexer
          .action(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3ConfigIndexerKey() {
  return ['api', '/api/v3/config/indexer'] as const
}

export function useGetApiV3ConfigIndexer<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.indexer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3ConfigIndexerKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.indexer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ConfigIndexer<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.indexer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3ConfigIndexerKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.indexer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3ConfigIndexerIdKey(
  params: Parameters<typeof client.api.v3.config.indexer>[0],
) {
  return ['api', '/api/v3/config/indexer/{id}', params] as const
}

export function useGetApiV3ConfigIndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.indexer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.config.indexer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigIndexerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.indexer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ConfigIndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.indexer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.config.indexer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigIndexerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.indexer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3ConfigIndexerIdKey() {
  return ['api', '/api/v3/config/indexer/{id}', 'PUT'] as const
}

export function usePutApiV3ConfigIndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.indexer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.config.indexer>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.config.indexer>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3ConfigIndexerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.config.indexer>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.config.indexer>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.config.indexer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.config.indexer>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.config
          .indexer(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3IndexerflagKey() {
  return ['api', '/api/v3/indexerflag'] as const
}

export function useGetApiV3Indexerflag<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.indexerflag.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3IndexerflagKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.indexerflag.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Indexerflag<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.indexerflag.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3IndexerflagKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.indexerflag.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3LanguageKey() {
  return ['api', '/api/v3/language'] as const
}

export function useGetApiV3Language<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.language.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.language.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.language.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3LanguageKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.language.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.language.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Language<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.language.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.language.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.language.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3LanguageKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.language.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.language.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3LanguageIdKey(params: Parameters<typeof client.api.v3.language>[0]) {
  return ['api', '/api/v3/language/{id}', params] as const
}

export function useGetApiV3LanguageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.language>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.language>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LanguageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.language(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3LanguageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.language>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.language>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LanguageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.language(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3LanguageprofileKey() {
  return ['api', '/api/v3/languageprofile'] as const
}

export function useGetApiV3Languageprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.languageprofile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.languageprofile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.languageprofile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LanguageprofileKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.languageprofile.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.languageprofile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Languageprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.languageprofile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.languageprofile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.languageprofile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LanguageprofileKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.languageprofile.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.languageprofile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3LanguageprofileKey() {
  return ['api', '/api/v3/languageprofile', 'POST'] as const
}

export function usePostApiV3Languageprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.languageprofile.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.languageprofile.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.languageprofile.post>[0]
      options?: Parameters<typeof client.api.v3.languageprofile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3LanguageprofileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.languageprofile.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.languageprofile.post>[0]
        options?: Parameters<typeof client.api.v3.languageprofile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.languageprofile.post>[0]
            options?: Parameters<typeof client.api.v3.languageprofile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.languageprofile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3LanguageprofileIdKey(
  params: Parameters<typeof client.api.v3.languageprofile>[0],
) {
  return ['api', '/api/v3/languageprofile/{id}', params] as const
}

export function useGetApiV3LanguageprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.languageprofile>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LanguageprofileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.languageprofile(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3LanguageprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.languageprofile>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LanguageprofileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.languageprofile(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3LanguageprofileIdKey() {
  return ['api', '/api/v3/languageprofile/{id}', 'PUT'] as const
}

export function usePutApiV3LanguageprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.languageprofile>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.languageprofile>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3LanguageprofileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.languageprofile>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.languageprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .languageprofile(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3LanguageprofileIdKey() {
  return ['api', '/api/v3/languageprofile/{id}', 'DELETE'] as const
}

export function useDeleteApiV3LanguageprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.languageprofile>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3LanguageprofileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.languageprofile>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.languageprofile>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .languageprofile(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3LanguageprofileSchemaKey() {
  return ['api', '/api/v3/languageprofile/schema'] as const
}

export function useGetApiV3LanguageprofileSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.languageprofile.schema.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.languageprofile.schema.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.languageprofile.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LanguageprofileSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.languageprofile.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.languageprofile.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3LanguageprofileSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.languageprofile.schema.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.languageprofile.schema.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.languageprofile.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LanguageprofileSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.languageprofile.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.languageprofile.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3LocalizationKey() {
  return ['api', '/api/v3/localization'] as const
}

export function useGetApiV3Localization<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.localization.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.localization.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.localization.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3LocalizationKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.localization.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.localization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Localization<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.localization.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.localization.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.localization.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3LocalizationKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.localization.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.localization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3LocalizationLanguageKey() {
  return ['api', '/api/v3/localization/language'] as const
}

export function useGetApiV3LocalizationLanguage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.localization.language.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.localization.language.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.localization.language.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LocalizationLanguageKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.localization.language.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.localization.language.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3LocalizationLanguage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.localization.language.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.localization.language.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.localization.language.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LocalizationLanguageKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.localization.language.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.localization.language.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3LocalizationIdKey(
  params: Parameters<typeof client.api.v3.localization>[0],
) {
  return ['api', '/api/v3/localization/{id}', params] as const
}

export function useGetApiV3LocalizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.localization>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.localization>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.localization>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.localization>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LocalizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.localization>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.localization(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3LocalizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.localization>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.localization>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.localization>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.localization>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LocalizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.localization>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.localization(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3LogKey(options?: Parameters<typeof client.api.v3.log.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/log', keyArgs] as const
}

export function useGetApiV3Log<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.log.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.log.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LogKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.log.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Log<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.log.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.log.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LogKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.log.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3LogFileKey() {
  return ['api', '/api/v3/log/file'] as const
}

export function useGetApiV3LogFile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.file.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.log.file.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.log.file.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3LogFileKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.log.file.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.log.file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3LogFile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.file.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.log.file.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.log.file.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3LogFileKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.log.file.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.log.file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3LogFileFilenameKey(
  params: Parameters<typeof client.api.v3.log.file>[0],
) {
  return ['api', '/api/v3/log/file/{filename}', params] as const
}

export function useGetApiV3LogFileFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.log.file>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.log.file>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LogFileFilenameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.log.file(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3LogFileFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.log.file>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.log.file>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LogFileFilenameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.log.file(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3ManualimportKey(
  options?: Parameters<typeof client.api.v3.manualimport.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/manualimport', keyArgs] as const
}

export function useGetApiV3Manualimport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.manualimport.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.manualimport.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.manualimport.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ManualimportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.manualimport.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.manualimport.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Manualimport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.manualimport.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.manualimport.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.manualimport.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ManualimportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.manualimport.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.manualimport.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3ManualimportKey() {
  return ['api', '/api/v3/manualimport', 'POST'] as const
}

export function usePostApiV3Manualimport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.manualimport.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.manualimport.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.manualimport.post>[0]
      options?: Parameters<typeof client.api.v3.manualimport.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3ManualimportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.manualimport.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.manualimport.post>[0]
        options?: Parameters<typeof client.api.v3.manualimport.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.manualimport.post>[0]
            options?: Parameters<typeof client.api.v3.manualimport.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.manualimport.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3MediacoverSeriesIdFilenameKey(
  params: Parameters<typeof client.api.v3.mediacover>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.mediacover>>[0],
) {
  return ['api', '/api/v3/mediacover/{seriesId}/{filename}', params, params2] as const
}

export function useGetApiV3MediacoverSeriesIdFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.mediacover>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.mediacover>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3MediacoverSeriesIdFilenameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.mediacover(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3MediacoverSeriesIdFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.mediacover>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.mediacover>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3MediacoverSeriesIdFilenameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.mediacover(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3ConfigMediamanagementKey() {
  return ['api', '/api/v3/config/mediamanagement'] as const
}

export function useGetApiV3ConfigMediamanagement<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.mediamanagement.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigMediamanagementKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.mediamanagement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ConfigMediamanagement<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.mediamanagement.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigMediamanagementKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.mediamanagement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3ConfigMediamanagementIdKey(
  params: Parameters<typeof client.api.v3.config.mediamanagement>[0],
) {
  return ['api', '/api/v3/config/mediamanagement/{id}', params] as const
}

export function useGetApiV3ConfigMediamanagementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.mediamanagement>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigMediamanagementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config
          .mediamanagement(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ConfigMediamanagementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.mediamanagement>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigMediamanagementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config
          .mediamanagement(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3ConfigMediamanagementIdKey() {
  return ['api', '/api/v3/config/mediamanagement/{id}', 'PUT'] as const
}

export function usePutApiV3ConfigMediamanagementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.mediamanagement>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3ConfigMediamanagementIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.config
          .mediamanagement(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3MetadataKey() {
  return ['api', '/api/v3/metadata'] as const
}

export function useGetApiV3Metadata<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.metadata.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.metadata.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3MetadataKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.metadata.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Metadata<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.metadata.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.metadata.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3MetadataKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.metadata.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3MetadataKey() {
  return ['api', '/api/v3/metadata', 'POST'] as const
}

export function usePostApiV3Metadata<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.metadata.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.metadata.post>[0]
      options?: Parameters<typeof client.api.v3.metadata.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3MetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.metadata.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.metadata.post>[0]
        options?: Parameters<typeof client.api.v3.metadata.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.metadata.post>[0]
            options?: Parameters<typeof client.api.v3.metadata.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.metadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3MetadataIdKey(params: Parameters<typeof client.api.v3.metadata>[0]) {
  return ['api', '/api/v3/metadata/{id}', params] as const
}

export function useGetApiV3MetadataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.metadata>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.metadata>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3MetadataIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.metadata(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3MetadataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.metadata>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.metadata>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3MetadataIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.metadata(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3MetadataIdKey() {
  return ['api', '/api/v3/metadata/{id}', 'PUT'] as const
}

export function usePutApiV3MetadataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.metadata>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.metadata>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.metadata>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3MetadataIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.metadata>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.metadata>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.metadata>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.metadata>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.metadata(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3MetadataIdKey() {
  return ['api', '/api/v3/metadata/{id}', 'DELETE'] as const
}

export function useDeleteApiV3MetadataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.metadata>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.metadata>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.metadata>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3MetadataIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.metadata>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.metadata>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.metadata>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.metadata>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.metadata(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3MetadataSchemaKey() {
  return ['api', '/api/v3/metadata/schema'] as const
}

export function useGetApiV3MetadataSchema<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.metadata.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3MetadataSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.metadata.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3MetadataSchema<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.metadata.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3MetadataSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.metadata.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3MetadataTestKey() {
  return ['api', '/api/v3/metadata/test', 'POST'] as const
}

export function usePostApiV3MetadataTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.test.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.metadata.test.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.metadata.test.post>[0]
      options?: Parameters<typeof client.api.v3.metadata.test.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3MetadataTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.metadata.test.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.metadata.test.post>[0]
        options?: Parameters<typeof client.api.v3.metadata.test.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.metadata.test.post>[0]
            options?: Parameters<typeof client.api.v3.metadata.test.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.metadata.test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3MetadataTestallKey() {
  return ['api', '/api/v3/metadata/testall', 'POST'] as const
}

export function usePostApiV3MetadataTestall<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.testall.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.metadata.testall.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.metadata.testall.post>[0]
      options?: Parameters<typeof client.api.v3.metadata.testall.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3MetadataTestallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.metadata.testall.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.metadata.testall.post>[0]
        options?: Parameters<typeof client.api.v3.metadata.testall.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.metadata.testall.post>[0]
            options?: Parameters<typeof client.api.v3.metadata.testall.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.metadata.testall.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3MetadataActionNameKey() {
  return ['api', '/api/v3/metadata/action/{name}', 'POST'] as const
}

export function usePostApiV3MetadataActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata.action>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.metadata.action>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata.action>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.metadata.action>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.metadata.action>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3MetadataActionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata.action>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.metadata.action>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.metadata.action>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.metadata.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.metadata.action>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.metadata
          .action(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3WantedMissingKey(
  options?: Parameters<typeof client.api.v3.wanted.missing.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/wanted/missing', keyArgs] as const
}

export function useGetApiV3WantedMissing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.wanted.missing.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3WantedMissingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.wanted.missing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3WantedMissing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.wanted.missing.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3WantedMissingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.wanted.missing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3WantedMissingIdKey(
  params: Parameters<typeof client.api.v3.wanted.missing>[0],
) {
  return ['api', '/api/v3/wanted/missing/{id}', params] as const
}

export function useGetApiV3WantedMissingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.missing>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.wanted.missing>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.missing>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.wanted.missing>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3WantedMissingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.missing>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.wanted.missing(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3WantedMissingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.missing>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.wanted.missing>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.missing>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.wanted.missing>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3WantedMissingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.wanted.missing>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.wanted.missing(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3ConfigNamingKey() {
  return ['api', '/api/v3/config/naming'] as const
}

export function useGetApiV3ConfigNaming<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.naming.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.config.naming.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.naming.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3ConfigNamingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.config.naming.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.naming.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ConfigNaming<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.naming.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.config.naming.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.naming.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3ConfigNamingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.config.naming.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.naming.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3ConfigNamingIdKey(
  params: Parameters<typeof client.api.v3.config.naming>[0],
) {
  return ['api', '/api/v3/config/naming/{id}', params] as const
}

export function useGetApiV3ConfigNamingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.naming>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.config.naming>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigNamingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.naming(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ConfigNamingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.naming>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.config.naming>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigNamingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.naming(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3ConfigNamingIdKey() {
  return ['api', '/api/v3/config/naming/{id}', 'PUT'] as const
}

export function usePutApiV3ConfigNamingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.naming>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.config.naming>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.config.naming>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3ConfigNamingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.config.naming>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.config.naming>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.config.naming>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.config.naming>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.config.naming(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3ConfigNamingExamplesKey(
  options?: Parameters<typeof client.api.v3.config.naming.examples.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/config/naming/examples', keyArgs] as const
}

export function useGetApiV3ConfigNamingExamples<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.naming.examples.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigNamingExamplesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.naming.examples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ConfigNamingExamples<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.naming.examples.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigNamingExamplesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.naming.examples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3NotificationKey() {
  return ['api', '/api/v3/notification'] as const
}

export function useGetApiV3Notification<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.notification.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.notification.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3NotificationKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.notification.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.notification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Notification<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.notification.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.notification.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3NotificationKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.notification.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.notification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3NotificationKey() {
  return ['api', '/api/v3/notification', 'POST'] as const
}

export function usePostApiV3Notification<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.notification.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.notification.post>[0]
      options?: Parameters<typeof client.api.v3.notification.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3NotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.notification.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.notification.post>[0]
        options?: Parameters<typeof client.api.v3.notification.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.notification.post>[0]
            options?: Parameters<typeof client.api.v3.notification.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.notification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3NotificationIdKey(
  params: Parameters<typeof client.api.v3.notification>[0],
) {
  return ['api', '/api/v3/notification/{id}', params] as const
}

export function useGetApiV3NotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.notification>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.notification>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3NotificationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.notification(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3NotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.notification>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.notification>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3NotificationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.notification(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3NotificationIdKey() {
  return ['api', '/api/v3/notification/{id}', 'PUT'] as const
}

export function usePutApiV3NotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.notification>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.notification>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.notification>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3NotificationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.notification>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.notification>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.notification>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.notification>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.notification(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3NotificationIdKey() {
  return ['api', '/api/v3/notification/{id}', 'DELETE'] as const
}

export function useDeleteApiV3NotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.notification>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.notification>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.notification>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3NotificationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.notification>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.notification>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.notification>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.notification>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .notification(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3NotificationSchemaKey() {
  return ['api', '/api/v3/notification/schema'] as const
}

export function useGetApiV3NotificationSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.notification.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3NotificationSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.notification.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3NotificationSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.notification.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3NotificationSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.notification.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3NotificationTestKey() {
  return ['api', '/api/v3/notification/test', 'POST'] as const
}

export function usePostApiV3NotificationTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.test.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.notification.test.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.notification.test.post>[0]
      options?: Parameters<typeof client.api.v3.notification.test.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3NotificationTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.notification.test.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.notification.test.post>[0]
        options?: Parameters<typeof client.api.v3.notification.test.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.notification.test.post>[0]
            options?: Parameters<typeof client.api.v3.notification.test.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.notification.test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3NotificationTestallKey() {
  return ['api', '/api/v3/notification/testall', 'POST'] as const
}

export function usePostApiV3NotificationTestall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.notification.testall.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.notification.testall.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.notification.testall.post>[0]
      options?: Parameters<typeof client.api.v3.notification.testall.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3NotificationTestallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.notification.testall.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.notification.testall.post>[0]
        options?: Parameters<typeof client.api.v3.notification.testall.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.notification.testall.post>[0]
            options?: Parameters<typeof client.api.v3.notification.testall.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.notification.testall.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3NotificationActionNameKey() {
  return ['api', '/api/v3/notification/action/{name}', 'POST'] as const
}

export function usePostApiV3NotificationActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification.action>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.notification.action>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.notification.action>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.notification.action>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.notification.action>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3NotificationActionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.notification.action>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.notification.action>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.notification.action>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.notification.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.notification.action>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.notification
          .action(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3ParseKey(options?: Parameters<typeof client.api.v3.parse.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/parse', keyArgs] as const
}

export function useGetApiV3Parse<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.parse.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.parse.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.parse.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ParseKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.parse.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.parse.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Parse<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.parse.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.parse.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.parse.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ParseKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.parse.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.parse.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPingKey() {
  return ['ping', '/ping'] as const
}

export function useGetPing<
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPing<
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadPingKey() {
  return ['ping', '/ping'] as const
}

export function useHeadPing<
  TError = Exclude<Awaited<ReturnType<typeof client.ping.head>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ping.head>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getHeadPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ping.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadPing<
  TError = Exclude<Awaited<ReturnType<typeof client.ping.head>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ping.head>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getHeadPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ping.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3QualitydefinitionIdKey(
  params: Parameters<typeof client.api.v3.qualitydefinition>[0],
) {
  return ['api', '/api/v3/qualitydefinition/{id}', params] as const
}

export function useGetApiV3QualitydefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.qualitydefinition>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QualitydefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.qualitydefinition(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3QualitydefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.qualitydefinition>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QualitydefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.qualitydefinition(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3QualitydefinitionIdKey() {
  return ['api', '/api/v3/qualitydefinition/{id}', 'PUT'] as const
}

export function usePutApiV3QualitydefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.qualitydefinition>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3QualitydefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .qualitydefinition(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3QualitydefinitionKey() {
  return ['api', '/api/v3/qualitydefinition'] as const
}

export function useGetApiV3Qualitydefinition<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.qualitydefinition.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QualitydefinitionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.qualitydefinition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Qualitydefinition<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.qualitydefinition.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QualitydefinitionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.qualitydefinition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3QualitydefinitionUpdateKey() {
  return ['api', '/api/v3/qualitydefinition/update', 'PUT'] as const
}

export function usePutApiV3QualitydefinitionUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.update.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.qualitydefinition.update.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.qualitydefinition.update.put>[0]
      options?: Parameters<typeof client.api.v3.qualitydefinition.update.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3QualitydefinitionUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.qualitydefinition.update.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.qualitydefinition.update.put>[0]
        options?: Parameters<typeof client.api.v3.qualitydefinition.update.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.qualitydefinition.update.put>[0]
            options?: Parameters<typeof client.api.v3.qualitydefinition.update.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.qualitydefinition.update.put(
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

export function getGetApiV3QualitydefinitionLimitsKey() {
  return ['api', '/api/v3/qualitydefinition/limits'] as const
}

export function useGetApiV3QualitydefinitionLimits<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.qualitydefinition.limits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QualitydefinitionLimitsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.qualitydefinition.limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3QualitydefinitionLimits<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.qualitydefinition.limits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QualitydefinitionLimitsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.qualitydefinition.limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3QualityprofileKey() {
  return ['api', '/api/v3/qualityprofile'] as const
}

export function useGetApiV3Qualityprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.qualityprofile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QualityprofileKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.qualityprofile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Qualityprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.qualityprofile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QualityprofileKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.qualityprofile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3QualityprofileKey() {
  return ['api', '/api/v3/qualityprofile', 'POST'] as const
}

export function usePostApiV3Qualityprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualityprofile.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.qualityprofile.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.qualityprofile.post>[0]
      options?: Parameters<typeof client.api.v3.qualityprofile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3QualityprofileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.qualityprofile.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.qualityprofile.post>[0]
        options?: Parameters<typeof client.api.v3.qualityprofile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.qualityprofile.post>[0]
            options?: Parameters<typeof client.api.v3.qualityprofile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.qualityprofile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3QualityprofileIdKey(
  params: Parameters<typeof client.api.v3.qualityprofile>[0],
) {
  return ['api', '/api/v3/qualityprofile/{id}', params] as const
}

export function useGetApiV3QualityprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.qualityprofile>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QualityprofileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.qualityprofile(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3QualityprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.qualityprofile>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QualityprofileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.qualityprofile(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3QualityprofileIdKey() {
  return ['api', '/api/v3/qualityprofile/{id}', 'PUT'] as const
}

export function usePutApiV3QualityprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.qualityprofile>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3QualityprofileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .qualityprofile(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3QualityprofileIdKey() {
  return ['api', '/api/v3/qualityprofile/{id}', 'DELETE'] as const
}

export function useDeleteApiV3QualityprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.qualityprofile>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3QualityprofileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .qualityprofile(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3QualityprofileSchemaKey() {
  return ['api', '/api/v3/qualityprofile/schema'] as const
}

export function useGetApiV3QualityprofileSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.qualityprofile.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QualityprofileSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.qualityprofile.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3QualityprofileSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.qualityprofile.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QualityprofileSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.qualityprofile.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV3QueueIdKey() {
  return ['api', '/api/v3/queue/{id}', 'DELETE'] as const
}

export function useDeleteApiV3QueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.queue>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.queue>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.queue>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.queue>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.queue>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3QueueIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.queue>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.queue>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.queue>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.queue>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.queue>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.queue(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3QueueBulkKey() {
  return ['api', '/api/v3/queue/bulk', 'DELETE'] as const
}

export function useDeleteApiV3QueueBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.bulk.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.queue.bulk.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.queue.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.queue.bulk.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3QueueBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.queue.bulk.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.queue.bulk.delete>[0]
        options?: Parameters<typeof client.api.v3.queue.bulk.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.queue.bulk.delete>[0]
            options?: Parameters<typeof client.api.v3.queue.bulk.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.queue.bulk.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3QueueKey(options?: Parameters<typeof client.api.v3.queue.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/queue', keyArgs] as const
}

export function useGetApiV3Queue<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.queue.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.queue.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QueueKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.queue.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.queue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Queue<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.queue.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.queue.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QueueKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.queue.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.queue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3QueueGrabIdKey() {
  return ['api', '/api/v3/queue/grab/{id}', 'POST'] as const
}

export function usePostApiV3QueueGrabId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.queue.grab>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.queue.grab>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.queue.grab>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.queue.grab>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.queue.grab>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3QueueGrabIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.queue.grab>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.queue.grab>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.queue.grab>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.queue.grab>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.queue.grab>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.queue.grab(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3QueueGrabBulkKey() {
  return ['api', '/api/v3/queue/grab/bulk', 'POST'] as const
}

export function usePostApiV3QueueGrabBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.grab.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.queue.grab.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.queue.grab.bulk.post>[0]
      options?: Parameters<typeof client.api.v3.queue.grab.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3QueueGrabBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.queue.grab.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.queue.grab.bulk.post>[0]
        options?: Parameters<typeof client.api.v3.queue.grab.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.queue.grab.bulk.post>[0]
            options?: Parameters<typeof client.api.v3.queue.grab.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.queue.grab.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3QueueDetailsKey(
  options?: Parameters<typeof client.api.v3.queue.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/queue/details', keyArgs] as const
}

export function useGetApiV3QueueDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.details.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.queue.details.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.queue.details.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QueueDetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.queue.details.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.queue.details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3QueueDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.details.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.queue.details.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.queue.details.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3QueueDetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.queue.details.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.queue.details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3QueueStatusKey() {
  return ['api', '/api/v3/queue/status'] as const
}

export function useGetApiV3QueueStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.queue.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.queue.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3QueueStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.queue.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.queue.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3QueueStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.queue.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.queue.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3QueueStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.queue.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.queue.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3ReleaseKey(options?: Parameters<typeof client.api.v3.release.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/release', keyArgs] as const
}

export function useGetApiV3Release<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.release.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.release.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ReleaseKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.release.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.release.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Release<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.release.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.release.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ReleaseKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.release.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.release.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3ReleaseKey() {
  return ['api', '/api/v3/release', 'POST'] as const
}

export function usePostApiV3Release<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.release.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.release.post>[0]
      options?: Parameters<typeof client.api.v3.release.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3ReleaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.release.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.release.post>[0]
        options?: Parameters<typeof client.api.v3.release.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.release.post>[0]
            options?: Parameters<typeof client.api.v3.release.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.release.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3ReleaseprofileKey() {
  return ['api', '/api/v3/releaseprofile'] as const
}

export function useGetApiV3Releaseprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.releaseprofile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ReleaseprofileKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.releaseprofile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Releaseprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.releaseprofile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ReleaseprofileKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.releaseprofile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3ReleaseprofileKey() {
  return ['api', '/api/v3/releaseprofile', 'POST'] as const
}

export function usePostApiV3Releaseprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.releaseprofile.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.releaseprofile.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.releaseprofile.post>[0]
      options?: Parameters<typeof client.api.v3.releaseprofile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3ReleaseprofileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.releaseprofile.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.releaseprofile.post>[0]
        options?: Parameters<typeof client.api.v3.releaseprofile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.releaseprofile.post>[0]
            options?: Parameters<typeof client.api.v3.releaseprofile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.releaseprofile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3ReleaseprofileIdKey(
  params: Parameters<typeof client.api.v3.releaseprofile>[0],
) {
  return ['api', '/api/v3/releaseprofile/{id}', params] as const
}

export function useGetApiV3ReleaseprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.releaseprofile>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ReleaseprofileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.releaseprofile(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ReleaseprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.releaseprofile>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ReleaseprofileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.releaseprofile(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3ReleaseprofileIdKey() {
  return ['api', '/api/v3/releaseprofile/{id}', 'PUT'] as const
}

export function usePutApiV3ReleaseprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.releaseprofile>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3ReleaseprofileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .releaseprofile(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3ReleaseprofileIdKey() {
  return ['api', '/api/v3/releaseprofile/{id}', 'DELETE'] as const
}

export function useDeleteApiV3ReleaseprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.releaseprofile>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3ReleaseprofileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .releaseprofile(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3ReleasePushKey() {
  return ['api', '/api/v3/release/push', 'POST'] as const
}

export function usePostApiV3ReleasePush<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.push.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.release.push.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.release.push.post>[0]
      options?: Parameters<typeof client.api.v3.release.push.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3ReleasePushKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.release.push.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.release.push.post>[0]
        options?: Parameters<typeof client.api.v3.release.push.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.release.push.post>[0]
            options?: Parameters<typeof client.api.v3.release.push.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.release.push.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3RemotepathmappingKey() {
  return ['api', '/api/v3/remotepathmapping'] as const
}

export function useGetApiV3Remotepathmapping<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.remotepathmapping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3RemotepathmappingKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.remotepathmapping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Remotepathmapping<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.remotepathmapping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3RemotepathmappingKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.remotepathmapping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3RemotepathmappingKey() {
  return ['api', '/api/v3/remotepathmapping', 'POST'] as const
}

export function usePostApiV3Remotepathmapping<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.remotepathmapping.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.remotepathmapping.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.remotepathmapping.post>[0]
      options?: Parameters<typeof client.api.v3.remotepathmapping.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3RemotepathmappingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.remotepathmapping.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.remotepathmapping.post>[0]
        options?: Parameters<typeof client.api.v3.remotepathmapping.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.remotepathmapping.post>[0]
            options?: Parameters<typeof client.api.v3.remotepathmapping.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.remotepathmapping.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3RemotepathmappingIdKey(
  params: Parameters<typeof client.api.v3.remotepathmapping>[0],
) {
  return ['api', '/api/v3/remotepathmapping/{id}', params] as const
}

export function useGetApiV3RemotepathmappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.remotepathmapping>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3RemotepathmappingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.remotepathmapping(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3RemotepathmappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.remotepathmapping>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3RemotepathmappingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.remotepathmapping(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3RemotepathmappingIdKey() {
  return ['api', '/api/v3/remotepathmapping/{id}', 'PUT'] as const
}

export function usePutApiV3RemotepathmappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.remotepathmapping>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3RemotepathmappingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .remotepathmapping(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3RemotepathmappingIdKey() {
  return ['api', '/api/v3/remotepathmapping/{id}', 'DELETE'] as const
}

export function useDeleteApiV3RemotepathmappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.remotepathmapping>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3RemotepathmappingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .remotepathmapping(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3RenameKey(options?: Parameters<typeof client.api.v3.rename.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/rename', keyArgs] as const
}

export function useGetApiV3Rename<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rename.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.rename.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.rename.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3RenameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.rename.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.rename.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Rename<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rename.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.rename.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.rename.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3RenameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.rename.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.rename.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3RenameBulkKey(
  options?: Parameters<typeof client.api.v3.rename.bulk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/rename/bulk', keyArgs] as const
}

export function useGetApiV3RenameBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rename.bulk.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.rename.bulk.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.rename.bulk.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3RenameBulkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.rename.bulk.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.rename.bulk.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3RenameBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rename.bulk.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.rename.bulk.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.rename.bulk.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3RenameBulkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.rename.bulk.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.rename.bulk.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3RootfolderKey() {
  return ['api', '/api/v3/rootfolder'] as const
}

export function useGetApiV3Rootfolder<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.rootfolder.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3RootfolderKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.rootfolder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Rootfolder<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.rootfolder.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3RootfolderKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.rootfolder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3RootfolderKey() {
  return ['api', '/api/v3/rootfolder', 'POST'] as const
}

export function usePostApiV3Rootfolder<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rootfolder.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.rootfolder.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.rootfolder.post>[0]
      options?: Parameters<typeof client.api.v3.rootfolder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3RootfolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.rootfolder.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.rootfolder.post>[0]
        options?: Parameters<typeof client.api.v3.rootfolder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.rootfolder.post>[0]
            options?: Parameters<typeof client.api.v3.rootfolder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.rootfolder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3RootfolderIdKey(params: Parameters<typeof client.api.v3.rootfolder>[0]) {
  return ['api', '/api/v3/rootfolder/{id}', params] as const
}

export function useGetApiV3RootfolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.rootfolder>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3RootfolderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.rootfolder(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3RootfolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.rootfolder>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3RootfolderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.rootfolder(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV3RootfolderIdKey() {
  return ['api', '/api/v3/rootfolder/{id}', 'DELETE'] as const
}

export function useDeleteApiV3RootfolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.rootfolder>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3RootfolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.rootfolder(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3SeasonpassKey() {
  return ['api', '/api/v3/seasonpass', 'POST'] as const
}

export function usePostApiV3Seasonpass<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.seasonpass.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.seasonpass.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.seasonpass.post>[0]
      options?: Parameters<typeof client.api.v3.seasonpass.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3SeasonpassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.seasonpass.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.seasonpass.post>[0]
        options?: Parameters<typeof client.api.v3.seasonpass.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.seasonpass.post>[0]
            options?: Parameters<typeof client.api.v3.seasonpass.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.seasonpass.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3SeriesKey(options?: Parameters<typeof client.api.v3.series.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/series', keyArgs] as const
}

export function useGetApiV3Series<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.series.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.series.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3SeriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.series.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.series.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Series<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.series.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.series.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3SeriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.series.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.series.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3SeriesKey() {
  return ['api', '/api/v3/series', 'POST'] as const
}

export function usePostApiV3Series<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.series.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.series.post>[0]
      options?: Parameters<typeof client.api.v3.series.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3SeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.series.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.series.post>[0]
        options?: Parameters<typeof client.api.v3.series.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.series.post>[0]
            options?: Parameters<typeof client.api.v3.series.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.series.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3SeriesIdKey(
  params: Parameters<typeof client.api.v3.series>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.series>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/series/{id}', params, keyArgs] as const
}

export function useGetApiV3SeriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.series>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.series>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3SeriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.series(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3SeriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.series>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.series>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3SeriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.series(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3SeriesIdKey() {
  return ['api', '/api/v3/series/{id}', 'PUT'] as const
}

export function usePutApiV3SeriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.series>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.series>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.series>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3SeriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.series>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.series>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.series>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.series>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.series(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3SeriesIdKey() {
  return ['api', '/api/v3/series/{id}', 'DELETE'] as const
}

export function useDeleteApiV3SeriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.series>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.series>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.series>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3SeriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.series>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.series>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.series>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.series>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.series(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV3SeriesEditorKey() {
  return ['api', '/api/v3/series/editor', 'PUT'] as const
}

export function usePutApiV3SeriesEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.editor.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.series.editor.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.series.editor.put>[0]
      options?: Parameters<typeof client.api.v3.series.editor.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3SeriesEditorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.series.editor.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.series.editor.put>[0]
        options?: Parameters<typeof client.api.v3.series.editor.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.series.editor.put>[0]
            options?: Parameters<typeof client.api.v3.series.editor.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.series.editor.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3SeriesEditorKey() {
  return ['api', '/api/v3/series/editor', 'DELETE'] as const
}

export function useDeleteApiV3SeriesEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.editor.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.series.editor.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.series.editor.delete>[0]
      options?: Parameters<typeof client.api.v3.series.editor.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3SeriesEditorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.series.editor.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.series.editor.delete>[0]
        options?: Parameters<typeof client.api.v3.series.editor.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.series.editor.delete>[0]
            options?: Parameters<typeof client.api.v3.series.editor.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.series.editor.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3SeriesIdFolderKey(params: Parameters<typeof client.api.v3.series>[0]) {
  return ['api', '/api/v3/series/{id}/folder', params] as const
}

export function useGetApiV3SeriesIdFolder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['folder']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.series>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['folder']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.series>['folder']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3SeriesIdFolderKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['folder']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.series(params).folder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3SeriesIdFolder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['folder']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.series>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['folder']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.series>['folder']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3SeriesIdFolderKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.series>['folder']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.series(params).folder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3SeriesImportKey() {
  return ['api', '/api/v3/series/import', 'POST'] as const
}

export function usePostApiV3SeriesImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.series.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.series.import.post>[0]
      options?: Parameters<typeof client.api.v3.series.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3SeriesImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.series.import.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.series.import.post>[0]
        options?: Parameters<typeof client.api.v3.series.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.series.import.post>[0]
            options?: Parameters<typeof client.api.v3.series.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.series.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3SeriesLookupKey(
  options?: Parameters<typeof client.api.v3.series.lookup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/series/lookup', keyArgs] as const
}

export function useGetApiV3SeriesLookup<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.lookup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.series.lookup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.series.lookup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3SeriesLookupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.series.lookup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.series.lookup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3SeriesLookup<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.series.lookup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.series.lookup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.series.lookup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3SeriesLookupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.series.lookup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.series.lookup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLoggedoutKey() {
  return ['loggedout', '/loggedout'] as const
}

export function useGetLoggedout<
  TError = Exclude<Awaited<ReturnType<typeof client.loggedout.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.loggedout.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.loggedout.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLoggedoutKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.loggedout.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loggedout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoggedout<
  TError = Exclude<Awaited<ReturnType<typeof client.loggedout.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.loggedout.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.loggedout.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLoggedoutKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.loggedout.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loggedout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContentPathKey(params: Parameters<typeof client.content>[0]) {
  return ['content', '/content/{path}', params] as const
}

export function useGetContentPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.content>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetContentPathKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.content(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContentPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.content>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetContentPathKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.content(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexKey() {
  return ['', '/'] as const
}

export function useGetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPathKey(params: Parameters<typeof client>[0]) {
  return ['{path}', '/{path}', params] as const
}

export function useGetPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPathKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPathKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3SystemStatusKey() {
  return ['api', '/api/v3/system/status'] as const
}

export function useGetApiV3SystemStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.system.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.system.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3SystemStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.system.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.system.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3SystemStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.system.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.system.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3SystemStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.system.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.system.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3SystemRoutesKey() {
  return ['api', '/api/v3/system/routes'] as const
}

export function useGetApiV3SystemRoutes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.routes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.system.routes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.system.routes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3SystemRoutesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.system.routes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.system.routes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3SystemRoutes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.routes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.system.routes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.system.routes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3SystemRoutesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.system.routes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.system.routes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3SystemRoutesDuplicateKey() {
  return ['api', '/api/v3/system/routes/duplicate'] as const
}

export function useGetApiV3SystemRoutesDuplicate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.system.routes.duplicate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3SystemRoutesDuplicateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.system.routes.duplicate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3SystemRoutesDuplicate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.system.routes.duplicate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3SystemRoutesDuplicateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.system.routes.duplicate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3SystemShutdownKey() {
  return ['api', '/api/v3/system/shutdown', 'POST'] as const
}

export function usePostApiV3SystemShutdown<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.shutdown.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.system.shutdown.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.system.shutdown.post>[0]
      options?: Parameters<typeof client.api.v3.system.shutdown.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3SystemShutdownKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.system.shutdown.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.system.shutdown.post>[0]
        options?: Parameters<typeof client.api.v3.system.shutdown.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.system.shutdown.post>[0]
            options?: Parameters<typeof client.api.v3.system.shutdown.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.system.shutdown.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3SystemRestartKey() {
  return ['api', '/api/v3/system/restart', 'POST'] as const
}

export function usePostApiV3SystemRestart<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.restart.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.system.restart.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.system.restart.post>[0]
      options?: Parameters<typeof client.api.v3.system.restart.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3SystemRestartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.system.restart.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.system.restart.post>[0]
        options?: Parameters<typeof client.api.v3.system.restart.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.system.restart.post>[0]
            options?: Parameters<typeof client.api.v3.system.restart.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.system.restart.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3TagKey() {
  return ['api', '/api/v3/tag'] as const
}

export function useGetApiV3Tag<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.tag.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.tag.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3TagKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.tag.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.tag.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Tag<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.tag.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.tag.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3TagKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.tag.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.tag.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3TagKey() {
  return ['api', '/api/v3/tag', 'POST'] as const
}

export function usePostApiV3Tag<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.tag.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v3.tag.post>[0]
      options?: Parameters<typeof client.api.v3.tag.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3TagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.tag.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v3.tag.post>[0]
        options?: Parameters<typeof client.api.v3.tag.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v3.tag.post>[0]
            options?: Parameters<typeof client.api.v3.tag.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.tag.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3TagIdKey(params: Parameters<typeof client.api.v3.tag>[0]) {
  return ['api', '/api/v3/tag/{id}', params] as const
}

export function useGetApiV3TagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v3.tag>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.tag>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3TagIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.tag(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3TagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v3.tag>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.tag>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3TagIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.tag(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3TagIdKey() {
  return ['api', '/api/v3/tag/{id}', 'PUT'] as const
}

export function usePutApiV3TagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v3.tag>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.tag>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.tag>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3TagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.tag>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.tag>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.tag>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.tag>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.tag(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3TagIdKey() {
  return ['api', '/api/v3/tag/{id}', 'DELETE'] as const
}

export function useDeleteApiV3TagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.tag>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.tag>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.tag>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3TagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.tag>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.tag>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v3.tag>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.tag>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.tag(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3TagDetailKey() {
  return ['api', '/api/v3/tag/detail'] as const
}

export function useGetApiV3TagDetail<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.tag.detail.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3TagDetailKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.tag.detail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3TagDetail<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.tag.detail.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3TagDetailKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.tag.detail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3TagDetailIdKey(params: Parameters<typeof client.api.v3.tag.detail>[0]) {
  return ['api', '/api/v3/tag/detail/{id}', params] as const
}

export function useGetApiV3TagDetailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.tag.detail>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.tag.detail>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3TagDetailIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.tag.detail(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3TagDetailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.tag.detail>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.tag.detail>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3TagDetailIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.tag.detail(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3SystemTaskKey() {
  return ['api', '/api/v3/system/task'] as const
}

export function useGetApiV3SystemTask<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.task.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.system.task.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.system.task.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3SystemTaskKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.system.task.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.system.task.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3SystemTask<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.task.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.system.task.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.system.task.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3SystemTaskKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.system.task.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.system.task.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3SystemTaskIdKey(
  params: Parameters<typeof client.api.v3.system.task>[0],
) {
  return ['api', '/api/v3/system/task/{id}', params] as const
}

export function useGetApiV3SystemTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.system.task>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.system.task>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3SystemTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.system.task(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3SystemTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.system.task>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.system.task>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3SystemTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.system.task(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3ConfigUiIdKey(params: Parameters<typeof client.api.v3.config.ui>[0]) {
  return ['api', '/api/v3/config/ui/{id}', params] as const
}

export function useGetApiV3ConfigUiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.ui>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.config.ui>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigUiIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.ui(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ConfigUiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.ui>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.config.ui>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ConfigUiIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.ui(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3ConfigUiIdKey() {
  return ['api', '/api/v3/config/ui/{id}', 'PUT'] as const
}

export function usePutApiV3ConfigUiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.ui>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.config.ui>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.config.ui>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3ConfigUiIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.config.ui>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.config.ui>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.config.ui>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.config.ui>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.config.ui(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3ConfigUiKey() {
  return ['api', '/api/v3/config/ui'] as const
}

export function useGetApiV3ConfigUi<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.ui.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3ConfigUiKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.ui.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ConfigUi<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.config.ui.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3ConfigUiKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.config.ui.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3UpdateKey() {
  return ['api', '/api/v3/update'] as const
}

export function useGetApiV3Update<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.update.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.update.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.update.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3UpdateKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.update.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.update.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Update<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.update.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.update.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.update.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3UpdateKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.update.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.update.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3LogFileUpdateKey() {
  return ['api', '/api/v3/log/file/update'] as const
}

export function useGetApiV3LogFileUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.log.file.update.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3LogFileUpdateKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.log.file.update.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3LogFileUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.log.file.update.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3LogFileUpdateKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.log.file.update.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3LogFileUpdateFilenameKey(
  params: Parameters<typeof client.api.v3.log.file.update>[0],
) {
  return ['api', '/api/v3/log/file/update/{filename}', params] as const
}

export function useGetApiV3LogFileUpdateFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.log.file.update>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.log.file.update>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LogFileUpdateFilenameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.log.file.update(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3LogFileUpdateFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.log.file.update>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.log.file.update>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3LogFileUpdateFilenameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.log.file.update(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
