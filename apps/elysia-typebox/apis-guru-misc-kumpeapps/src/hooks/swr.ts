import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAppkeyKey() {
  return ['appkey'] as const
}

export function getAuthenticationKey() {
  return ['authentication'] as const
}

export function getAuthkeyKey() {
  return ['authkey'] as const
}

export function getKkidKey() {
  return ['kkid'] as const
}

export function getPutAppkeyKey() {
  return ['appkey', '/appkey', 'PUT'] as const
}

export function usePutAppkey<
  TError = Exclude<Awaited<ReturnType<typeof client.appkey.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.appkey.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.appkey.put>[0]
      options: Parameters<typeof client.appkey.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppkeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.appkey.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.appkey.put>[0]
        options: Parameters<typeof client.appkey.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.appkey.put>[0]
            options: Parameters<typeof client.appkey.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.appkey.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppkeyKey() {
  return ['appkey', '/appkey', 'POST'] as const
}

export function usePostAppkey<
  TError = Exclude<Awaited<ReturnType<typeof client.appkey.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.appkey.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.appkey.post>[0]
      options: Parameters<typeof client.appkey.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppkeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.appkey.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.appkey.post>[0]
        options: Parameters<typeof client.appkey.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.appkey.post>[0]
            options: Parameters<typeof client.appkey.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.appkey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAppkeyKey() {
  return ['appkey', '/appkey', 'PATCH'] as const
}

export function usePatchAppkey<
  TError = Exclude<Awaited<ReturnType<typeof client.appkey.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.appkey.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.appkey.patch>[0]
      options: Parameters<typeof client.appkey.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAppkeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.appkey.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.appkey.patch>[0]
        options: Parameters<typeof client.appkey.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.appkey.patch>[0]
            options: Parameters<typeof client.appkey.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.appkey.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAuthenticationAppkeyKey() {
  return ['authentication', '/authentication/appkey', 'PUT'] as const
}

export function usePutAuthenticationAppkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.appkey.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.authentication.appkey.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.authentication.appkey.put>[0]
      options: Parameters<typeof client.authentication.appkey.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuthenticationAppkeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.authentication.appkey.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.authentication.appkey.put>[0]
        options: Parameters<typeof client.authentication.appkey.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.authentication.appkey.put>[0]
            options: Parameters<typeof client.authentication.appkey.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.authentication.appkey.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthenticationAppkeyKey() {
  return ['authentication', '/authentication/appkey', 'POST'] as const
}

export function usePostAuthenticationAppkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.appkey.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.authentication.appkey.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.authentication.appkey.post>[0]
      options: Parameters<typeof client.authentication.appkey.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthenticationAppkeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.authentication.appkey.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.authentication.appkey.post>[0]
        options: Parameters<typeof client.authentication.appkey.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.authentication.appkey.post>[0]
            options: Parameters<typeof client.authentication.appkey.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.authentication.appkey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAuthenticationAppkeyKey() {
  return ['authentication', '/authentication/appkey', 'PATCH'] as const
}

export function usePatchAuthenticationAppkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.appkey.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.authentication.appkey.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.authentication.appkey.patch>[0]
      options: Parameters<typeof client.authentication.appkey.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAuthenticationAppkeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.authentication.appkey.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.authentication.appkey.patch>[0]
        options: Parameters<typeof client.authentication.appkey.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.authentication.appkey.patch>[0]
            options: Parameters<typeof client.authentication.appkey.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.authentication.appkey.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthenticationAuthkeyKey(
  options: Parameters<typeof client.authentication.authkey.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authentication', '/authentication/authkey', keyArgs] as const
}

export function useGetAuthenticationAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.authkey.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.authentication.authkey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.authentication.authkey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthenticationAuthkeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.authentication.authkey.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authentication.authkey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthenticationAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.authkey.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.authentication.authkey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.authentication.authkey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthenticationAuthkeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.authentication.authkey.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authentication.authkey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAuthenticationAuthkeyKey() {
  return ['authentication', '/authentication/authkey', 'PUT'] as const
}

export function usePutAuthenticationAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.authkey.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.authentication.authkey.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.authentication.authkey.put>[0]
      options: Parameters<typeof client.authentication.authkey.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuthenticationAuthkeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.authentication.authkey.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.authentication.authkey.put>[0]
        options: Parameters<typeof client.authentication.authkey.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.authentication.authkey.put>[0]
            options: Parameters<typeof client.authentication.authkey.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.authentication.authkey.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthenticationAuthkeyKey() {
  return ['authentication', '/authentication/authkey', 'POST'] as const
}

export function usePostAuthenticationAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.authkey.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.authentication.authkey.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.authentication.authkey.post>[0]
      options: Parameters<typeof client.authentication.authkey.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthenticationAuthkeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.authentication.authkey.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.authentication.authkey.post>[0]
        options: Parameters<typeof client.authentication.authkey.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.authentication.authkey.post>[0]
            options: Parameters<typeof client.authentication.authkey.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.authentication.authkey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAuthenticationAuthkeyKey() {
  return ['authentication', '/authentication/authkey', 'PATCH'] as const
}

export function usePatchAuthenticationAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.authkey.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.authentication.authkey.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.authentication.authkey.patch>[0]
      options: Parameters<typeof client.authentication.authkey.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAuthenticationAuthkeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.authentication.authkey.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.authentication.authkey.patch>[0]
        options: Parameters<typeof client.authentication.authkey.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.authentication.authkey.patch>[0]
            options: Parameters<typeof client.authentication.authkey.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.authentication.authkey.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthenticationVerifyotpKey(
  options: Parameters<typeof client.authentication.verifyotp.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authentication', '/authentication/verifyotp', keyArgs] as const
}

export function useGetAuthenticationVerifyotp<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.verifyotp.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.authentication.verifyotp.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.authentication.verifyotp.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthenticationVerifyotpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.authentication.verifyotp.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authentication.verifyotp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthenticationVerifyotp<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.verifyotp.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.authentication.verifyotp.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.authentication.verifyotp.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthenticationVerifyotpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.authentication.verifyotp.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authentication.verifyotp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuthkeyKey(options: Parameters<typeof client.authkey.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authkey', '/authkey', keyArgs] as const
}

export function useGetAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authkey.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.authkey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.authkey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthkeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.authkey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authkey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authkey.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.authkey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.authkey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthkeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.authkey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authkey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAuthkeyKey() {
  return ['authkey', '/authkey', 'PUT'] as const
}

export function usePutAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authkey.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.authkey.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.authkey.put>[0]
      options: Parameters<typeof client.authkey.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuthkeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.authkey.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.authkey.put>[0]
        options: Parameters<typeof client.authkey.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.authkey.put>[0]
            options: Parameters<typeof client.authkey.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.authkey.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthkeyKey() {
  return ['authkey', '/authkey', 'POST'] as const
}

export function usePostAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authkey.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.authkey.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.authkey.post>[0]
      options: Parameters<typeof client.authkey.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthkeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.authkey.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.authkey.post>[0]
        options: Parameters<typeof client.authkey.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.authkey.post>[0]
            options: Parameters<typeof client.authkey.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.authkey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAuthkeyKey() {
  return ['authkey', '/authkey', 'PATCH'] as const
}

export function usePatchAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authkey.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.authkey.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.authkey.patch>[0]
      options: Parameters<typeof client.authkey.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAuthkeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.authkey.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.authkey.patch>[0]
        options: Parameters<typeof client.authkey.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.authkey.patch>[0]
            options: Parameters<typeof client.authkey.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.authkey.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKkidAllowanceKey(options: Parameters<typeof client.kkid.allowance.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kkid', '/kkid/allowance', keyArgs] as const
}

export function useGetKkidAllowance<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.allowance.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.allowance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.kkid.allowance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKkidAllowanceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.kkid.allowance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kkid.allowance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKkidAllowance<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.allowance.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.allowance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.kkid.allowance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKkidAllowanceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.kkid.allowance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kkid.allowance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKkidAllowanceKey() {
  return ['kkid', '/kkid/allowance', 'POST'] as const
}

export function usePostKkidAllowance<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.allowance.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.allowance.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.kkid.allowance.post>[0]
      options: Parameters<typeof client.kkid.allowance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKkidAllowanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.kkid.allowance.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.kkid.allowance.post>[0]
        options: Parameters<typeof client.kkid.allowance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.kkid.allowance.post>[0]
            options: Parameters<typeof client.kkid.allowance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.kkid.allowance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKkidApnsKey() {
  return ['kkid', '/kkid/apns', 'POST'] as const
}

export function usePostKkidApns<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.apns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.apns.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.kkid.apns.post>[0]
      options: Parameters<typeof client.kkid.apns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKkidApnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.kkid.apns.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.kkid.apns.post>[0]
        options: Parameters<typeof client.kkid.apns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.kkid.apns.post>[0]
            options: Parameters<typeof client.kkid.apns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.kkid.apns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKkidChorelistKey(options?: Parameters<typeof client.kkid.chorelist.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kkid', '/kkid/chorelist', keyArgs] as const
}

export function useGetKkidChorelist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.chorelist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.chorelist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.kkid.chorelist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKkidChorelistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.kkid.chorelist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kkid.chorelist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKkidChorelist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.chorelist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.chorelist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.kkid.chorelist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKkidChorelistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.kkid.chorelist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kkid.chorelist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKkidChorelistKey() {
  return ['kkid', '/kkid/chorelist', 'PUT'] as const
}

export function usePutKkidChorelist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.chorelist.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.chorelist.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.kkid.chorelist.put>[0]
      options: Parameters<typeof client.kkid.chorelist.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKkidChorelistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.kkid.chorelist.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.kkid.chorelist.put>[0]
        options: Parameters<typeof client.kkid.chorelist.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.kkid.chorelist.put>[0]
            options: Parameters<typeof client.kkid.chorelist.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.kkid.chorelist.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKkidChorelistKey() {
  return ['kkid', '/kkid/chorelist', 'POST'] as const
}

export function usePostKkidChorelist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.chorelist.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.chorelist.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.kkid.chorelist.post>[0]
      options: Parameters<typeof client.kkid.chorelist.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKkidChorelistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.kkid.chorelist.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.kkid.chorelist.post>[0]
        options: Parameters<typeof client.kkid.chorelist.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.kkid.chorelist.post>[0]
            options: Parameters<typeof client.kkid.chorelist.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.kkid.chorelist.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKkidChorelistKey() {
  return ['kkid', '/kkid/chorelist', 'DELETE'] as const
}

export function useDeleteKkidChorelist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.chorelist.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.chorelist.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.kkid.chorelist.delete>[0]
      options: Parameters<typeof client.kkid.chorelist.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKkidChorelistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.kkid.chorelist.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.kkid.chorelist.delete>[0]
        options: Parameters<typeof client.kkid.chorelist.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.kkid.chorelist.delete>[0]
            options: Parameters<typeof client.kkid.chorelist.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.kkid.chorelist.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKkidMasteruserKey() {
  return ['kkid', '/kkid/masteruser', 'POST'] as const
}

export function usePostKkidMasteruser<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.masteruser.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.masteruser.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.kkid.masteruser.post>[0]
      options: Parameters<typeof client.kkid.masteruser.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKkidMasteruserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.kkid.masteruser.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.kkid.masteruser.post>[0]
        options: Parameters<typeof client.kkid.masteruser.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.kkid.masteruser.post>[0]
            options: Parameters<typeof client.kkid.masteruser.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.kkid.masteruser.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKkidShareKey(options: Parameters<typeof client.kkid.share.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kkid', '/kkid/share', keyArgs] as const
}

export function useGetKkidShare<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.share.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.share.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.kkid.share.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKkidShareKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.kkid.share.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kkid.share.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKkidShare<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.share.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.share.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.kkid.share.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKkidShareKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.kkid.share.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kkid.share.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKkidUserKey(options?: Parameters<typeof client.kkid.user.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kkid', '/kkid/user', keyArgs] as const
}

export function useGetKkidUser<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.kkid.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKkidUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.kkid.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kkid.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKkidUser<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.kkid.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKkidUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.kkid.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kkid.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKkidUserlistKey(options?: Parameters<typeof client.kkid.userlist.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kkid', '/kkid/userlist', keyArgs] as const
}

export function useGetKkidUserlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.userlist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.userlist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.kkid.userlist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKkidUserlistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.kkid.userlist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kkid.userlist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKkidUserlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.userlist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.userlist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.kkid.userlist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKkidUserlistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.kkid.userlist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kkid.userlist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKkidUserlistKey() {
  return ['kkid', '/kkid/userlist', 'PUT'] as const
}

export function usePutKkidUserlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.userlist.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.userlist.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.kkid.userlist.put>[0]
      options: Parameters<typeof client.kkid.userlist.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKkidUserlistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.kkid.userlist.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.kkid.userlist.put>[0]
        options: Parameters<typeof client.kkid.userlist.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.kkid.userlist.put>[0]
            options: Parameters<typeof client.kkid.userlist.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.kkid.userlist.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKkidUserlistKey() {
  return ['kkid', '/kkid/userlist', 'POST'] as const
}

export function usePostKkidUserlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.userlist.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.userlist.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.kkid.userlist.post>[0]
      options: Parameters<typeof client.kkid.userlist.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKkidUserlistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.kkid.userlist.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.kkid.userlist.post>[0]
        options: Parameters<typeof client.kkid.userlist.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.kkid.userlist.post>[0]
            options: Parameters<typeof client.kkid.userlist.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.kkid.userlist.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKkidUserlistKey() {
  return ['kkid', '/kkid/userlist', 'DELETE'] as const
}

export function useDeleteKkidUserlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.userlist.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.userlist.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.kkid.userlist.delete>[0]
      options: Parameters<typeof client.kkid.userlist.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKkidUserlistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.kkid.userlist.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.kkid.userlist.delete>[0]
        options: Parameters<typeof client.kkid.userlist.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.kkid.userlist.delete>[0]
            options: Parameters<typeof client.kkid.userlist.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.kkid.userlist.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKkidWishlistKey(options?: Parameters<typeof client.kkid.wishlist.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kkid', '/kkid/wishlist', keyArgs] as const
}

export function useGetKkidWishlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.wishlist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.wishlist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.kkid.wishlist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKkidWishlistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.kkid.wishlist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kkid.wishlist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKkidWishlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.wishlist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.wishlist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.kkid.wishlist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKkidWishlistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.kkid.wishlist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kkid.wishlist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKkidWishlistKey() {
  return ['kkid', '/kkid/wishlist', 'PUT'] as const
}

export function usePutKkidWishlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.wishlist.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.wishlist.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.kkid.wishlist.put>[0]
      options: Parameters<typeof client.kkid.wishlist.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKkidWishlistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.kkid.wishlist.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.kkid.wishlist.put>[0]
        options: Parameters<typeof client.kkid.wishlist.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.kkid.wishlist.put>[0]
            options: Parameters<typeof client.kkid.wishlist.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.kkid.wishlist.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKkidWishlistKey() {
  return ['kkid', '/kkid/wishlist', 'POST'] as const
}

export function usePostKkidWishlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.wishlist.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.wishlist.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.kkid.wishlist.post>[0]
      options: Parameters<typeof client.kkid.wishlist.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKkidWishlistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.kkid.wishlist.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.kkid.wishlist.post>[0]
        options: Parameters<typeof client.kkid.wishlist.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.kkid.wishlist.post>[0]
            options: Parameters<typeof client.kkid.wishlist.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.kkid.wishlist.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKkidWishlistKey() {
  return ['kkid', '/kkid/wishlist', 'DELETE'] as const
}

export function useDeleteKkidWishlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.wishlist.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.kkid.wishlist.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.kkid.wishlist.delete>[0]
      options: Parameters<typeof client.kkid.wishlist.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKkidWishlistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.kkid.wishlist.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.kkid.wishlist.delete>[0]
        options: Parameters<typeof client.kkid.wishlist.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.kkid.wishlist.delete>[0]
            options: Parameters<typeof client.kkid.wishlist.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.kkid.wishlist.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
