import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV1EmojiCustomAllKey(
  options: Parameters<(typeof client.api.v1)['emoji-custom.all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/emoji-custom.all', keyArgs] as const
}

export function useGetApiV1EmojiCustomAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.all']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.all']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['emoji-custom.all']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmojiCustomAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['emoji-custom.all'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmojiCustomAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.all']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.all']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['emoji-custom.all']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmojiCustomAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['emoji-custom.all'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1EmojiCustomCreateKey() {
  return ['api', '/api/v1/emoji-custom.create', 'POST'] as const
}

export function usePostApiV1EmojiCustomCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['emoji-custom.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['emoji-custom.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EmojiCustomCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['emoji-custom.create']['post']>[0]
        options: Parameters<(typeof client.api.v1)['emoji-custom.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['emoji-custom.create']['post']>[0]
            options: Parameters<(typeof client.api.v1)['emoji-custom.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['emoji-custom.create'].post(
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

export function getPostApiV1EmojiCustomDeleteKey() {
  return ['api', '/api/v1/emoji-custom.delete', 'POST'] as const
}

export function usePostApiV1EmojiCustomDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['emoji-custom.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['emoji-custom.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EmojiCustomDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['emoji-custom.delete']['post']>[0]
        options: Parameters<(typeof client.api.v1)['emoji-custom.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['emoji-custom.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['emoji-custom.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['emoji-custom.delete'].post(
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

export function getGetApiV1EmojiCustomListKey(
  options: Parameters<(typeof client.api.v1)['emoji-custom.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/emoji-custom.list', keyArgs] as const
}

export function useGetApiV1EmojiCustomList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['emoji-custom.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmojiCustomListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['emoji-custom.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmojiCustomList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['emoji-custom.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmojiCustomListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['emoji-custom.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1EmojiCustomUpdateKey() {
  return ['api', '/api/v1/emoji-custom.update', 'POST'] as const
}

export function usePostApiV1EmojiCustomUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['emoji-custom.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['emoji-custom.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EmojiCustomUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['emoji-custom.update']['post']>[0]
        options: Parameters<(typeof client.api.v1)['emoji-custom.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['emoji-custom.update']['post']>[0]
            options: Parameters<(typeof client.api.v1)['emoji-custom.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['emoji-custom.update'].post(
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

export function getGetApiV1CustomSoundsListKey(
  options: Parameters<(typeof client.api.v1)['custom-sounds.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/custom-sounds.list', keyArgs] as const
}

export function useGetApiV1CustomSoundsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['custom-sounds.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomSoundsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['custom-sounds.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CustomSoundsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['custom-sounds.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomSoundsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['custom-sounds.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CustomSoundsCreateKey() {
  return ['api', '/api/v1/custom-sounds.create', 'POST'] as const
}

export function usePostApiV1CustomSoundsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['custom-sounds.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['custom-sounds.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CustomSoundsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['custom-sounds.create']['post']>[0]
        options: Parameters<(typeof client.api.v1)['custom-sounds.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['custom-sounds.create']['post']>[0]
            options: Parameters<(typeof client.api.v1)['custom-sounds.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['custom-sounds.create'].post(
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

export function getPostApiV1CustomSoundsUpdateKey() {
  return ['api', '/api/v1/custom-sounds.update', 'POST'] as const
}

export function usePostApiV1CustomSoundsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['custom-sounds.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['custom-sounds.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CustomSoundsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['custom-sounds.update']['post']>[0]
        options: Parameters<(typeof client.api.v1)['custom-sounds.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['custom-sounds.update']['post']>[0]
            options: Parameters<(typeof client.api.v1)['custom-sounds.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['custom-sounds.update'].post(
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

export function getGetApiV1CustomUserStatusListKey(
  options: Parameters<(typeof client.api.v1)['custom-user-status.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/custom-user-status.list', keyArgs] as const
}

export function useGetApiV1CustomUserStatusList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['custom-user-status.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomUserStatusListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['custom-user-status.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CustomUserStatusList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['custom-user-status.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomUserStatusListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['custom-user-status.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CustomUserStatusCreateKey() {
  return ['api', '/api/v1/custom-user-status.create', 'POST'] as const
}

export function usePostApiV1CustomUserStatusCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['custom-user-status.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['custom-user-status.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CustomUserStatusCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['custom-user-status.create']['post']>[0]
        options: Parameters<(typeof client.api.v1)['custom-user-status.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['custom-user-status.create']['post']>[0]
            options: Parameters<(typeof client.api.v1)['custom-user-status.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['custom-user-status.create'].post(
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

export function getPostApiV1CustomUserStatusUpdateKey() {
  return ['api', '/api/v1/custom-user-status.update', 'POST'] as const
}

export function usePostApiV1CustomUserStatusUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['custom-user-status.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['custom-user-status.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CustomUserStatusUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['custom-user-status.update']['post']>[0]
        options: Parameters<(typeof client.api.v1)['custom-user-status.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['custom-user-status.update']['post']>[0]
            options: Parameters<(typeof client.api.v1)['custom-user-status.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['custom-user-status.update'].post(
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

export function getPostApiV1CustomUserStatusDeleteKey() {
  return ['api', '/api/v1/custom-user-status.delete', 'POST'] as const
}

export function usePostApiV1CustomUserStatusDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['custom-user-status.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['custom-user-status.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CustomUserStatusDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['custom-user-status.delete']['post']>[0]
        options: Parameters<(typeof client.api.v1)['custom-user-status.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['custom-user-status.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['custom-user-status.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['custom-user-status.delete'].post(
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

export function getPostApiV1AssetsSetAssetKey() {
  return ['api', '/api/v1/assets.setAsset', 'POST'] as const
}

export function usePostApiV1AssetsSetAsset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['assets.setAsset']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['assets.setAsset']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['assets.setAsset']['post']>[0]
      options: Parameters<(typeof client.api.v1)['assets.setAsset']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AssetsSetAssetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['assets.setAsset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['assets.setAsset']['post']>[0]
        options: Parameters<(typeof client.api.v1)['assets.setAsset']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['assets.setAsset']['post']>[0]
            options: Parameters<(typeof client.api.v1)['assets.setAsset']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['assets.setAsset'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AssetsUnsetAssetKey() {
  return ['api', '/api/v1/assets.unsetAsset', 'POST'] as const
}

export function usePostApiV1AssetsUnsetAsset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['assets.unsetAsset']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['assets.unsetAsset']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['assets.unsetAsset']['post']>[0]
      options: Parameters<(typeof client.api.v1)['assets.unsetAsset']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AssetsUnsetAssetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['assets.unsetAsset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['assets.unsetAsset']['post']>[0]
        options: Parameters<(typeof client.api.v1)['assets.unsetAsset']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['assets.unsetAsset']['post']>[0]
            options: Parameters<(typeof client.api.v1)['assets.unsetAsset']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['assets.unsetAsset'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1CustomSoundsDeleteKey() {
  return ['api', '/api/v1/custom-sounds.delete', 'POST'] as const
}

export function usePostApiV1CustomSoundsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['custom-sounds.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['custom-sounds.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CustomSoundsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['custom-sounds.delete']['post']>[0]
        options: Parameters<(typeof client.api.v1)['custom-sounds.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['custom-sounds.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['custom-sounds.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['custom-sounds.delete'].post(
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

export function getGetApiV1CustomSoundsGetOneKey(
  options: Parameters<(typeof client.api.v1)['custom-sounds.getOne']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/custom-sounds.getOne', keyArgs] as const
}

export function useGetApiV1CustomSoundsGetOne<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.getOne']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.getOne']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['custom-sounds.getOne']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomSoundsGetOneKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.getOne']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['custom-sounds.getOne'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CustomSoundsGetOne<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.getOne']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.getOne']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['custom-sounds.getOne']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomSoundsGetOneKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.getOne']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['custom-sounds.getOne'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
