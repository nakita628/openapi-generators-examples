import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
    >['avatar']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/avatar',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['avatar']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['avatar']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['avatar']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['avatar']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .avatar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['avatar']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['avatar']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['avatar']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['avatar']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .avatar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/avatar', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['avatar']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['avatar']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['avatar']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['avatar']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['avatar']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['avatar']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['avatar']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['avatar']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['avatar']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .avatar.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/avatar', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['avatar']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['avatar']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['avatar']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['avatar']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['avatar']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['avatar']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['avatar']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['avatar']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['avatar']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .avatar.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmojiKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/avatar/emoji',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmoji<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['avatar']['emoji']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['avatar']['emoji']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['avatar']['emoji']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['avatar']['emoji']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmojiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['avatar']['emoji']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['avatar']['emoji']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['avatar']['emoji']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['avatar']['emoji']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['avatar']['emoji']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .avatar.emoji.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/avatar/dark',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDark<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['avatar']['dark']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['avatar']['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['avatar']['dark']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['avatar']['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .avatar.dark.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDark<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['avatar']['dark']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['avatar']['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['avatar']['dark']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['avatar']['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .avatar.dark.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
    >['matrix-avatar']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['matrix-avatar']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/matrix-avatar/{size}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['matrix-avatar']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
    >['matrix-avatar']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['matrix-avatar']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['matrix-avatar']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeKey(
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['matrix-avatar']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['matrix-avatar'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['matrix-avatar']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
    >['matrix-avatar']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['matrix-avatar']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['matrix-avatar']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeKey(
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['matrix-avatar']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['matrix-avatar'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionBanTokenKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/ban/{token}', params, params2] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionBanToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionBanTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .ban(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionBanToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionBanTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .ban(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBanTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/ban/{token}', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionBanToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionBanTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
          >['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .ban(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanIdKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/ban/{token}/{banId}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>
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
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>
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
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
                >
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
                >
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .ban(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionBotTokenKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}', params, params2] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionBotToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionBotTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bot(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionBotToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionBotTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bot(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}/{botId}', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionBotTokenBotId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
          >['post']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
                >
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
                >
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bot(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}/{botId}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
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
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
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
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
                >
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
                >
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bot(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['breakout-rooms'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['breakout-rooms'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcastKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/broadcast',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcast<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
        >['broadcast']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['broadcast']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['broadcast']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['broadcast']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['broadcast']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['broadcast']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['broadcast']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['broadcast']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['broadcast']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['breakout-rooms'](params2)
          .broadcast.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendeesKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/attendees',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendees<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
        >['attendees']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['attendees']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['attendees']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['attendees']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['attendees']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['attendees']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['attendees']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['attendees']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['attendees']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['breakout-rooms'](params2)
          .attendees.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/request-assistance',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistance<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
        >['request-assistance']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['request-assistance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['request-assistance']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['request-assistance']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['request-assistance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['request-assistance']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['request-assistance']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['request-assistance']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['request-assistance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['breakout-rooms'](params2)
          ['request-assistance'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/request-assistance',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistance<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
        >['request-assistance']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['request-assistance']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['request-assistance']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['request-assistance']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['request-assistance']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['request-assistance']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['request-assistance']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['request-assistance']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['request-assistance']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['breakout-rooms'](params2)
          ['request-assistance'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/rooms',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRooms<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
        >['rooms']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['rooms']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['rooms']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['rooms']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['rooms']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['rooms']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['rooms']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['rooms']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['rooms']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['breakout-rooms'](params2)
          .rooms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/rooms',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRooms<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
        >['rooms']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['rooms']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['rooms']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['rooms']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['rooms']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['rooms']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['rooms']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['rooms']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['rooms']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['breakout-rooms'](params2)
          .rooms.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitchKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/switch',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
        >['switch']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['switch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['switch']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['switch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
            >['switch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['switch']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
          >['switch']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['switch']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
              >['switch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['breakout-rooms'](params2)
          .switch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionDashboardEventsKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/dashboard/events', params] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionDashboardEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['dashboard']['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['dashboard']['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['dashboard']['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionDashboardEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['dashboard']['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .dashboard.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionDashboardEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['dashboard']['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['dashboard']['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['dashboard']['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionDashboardEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['dashboard']['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .dashboard.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/mutual-events',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['mutual-events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['mutual-events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['mutual-events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['mutual-events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['mutual-events'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['mutual-events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['mutual-events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['mutual-events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['mutual-events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['mutual-events'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionCallTokenKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}', params, params2] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionCallToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionCallTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .call(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionCallToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionCallTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .call(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionCallTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionCallToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionCallTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .call(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionCallToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .call(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionCallTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionCallToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionCallTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .call(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
    >['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/download',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionCallTokenDownload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
      >['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .call(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionCallTokenDownload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
      >['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .call(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/federation', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['federation']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['federation']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['federation']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['federation']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['federation']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['federation']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['federation']['put']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['federation']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['federation']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .call(params2)
          .federation.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/federation',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['federation']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['federation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['federation']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['federation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['federation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['federation']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['federation']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['federation']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['federation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .call(params2)
          .federation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/federation',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['federation']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['federation']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['federation']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['federation']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['federation']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['federation']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['federation']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['federation']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['federation']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .call(params2)
          .federation.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/ring/{attendeeId}',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['ring']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']>['ring']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['ring']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['ring']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['ring']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['ring']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['ring']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['ring']
          >['post']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
                >['ring']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
                >['ring']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .call(params2)
          .ring(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/dialout/{attendeeId}',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
          >['dialout']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
    >['dialout']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['dialout']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['dialout']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['dialout']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
              >['dialout']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['dialout']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['dialout']
          >['post']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
                >['dialout']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
                >['dialout']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .call(params2)
          .dialout(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/notification-state',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['notification-state']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['notification-state']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
      >['notification-state']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['notification-state']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .call(params2)
          ['notification-state'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['notification-state']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['notification-state']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
      >['notification-state']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
            >['notification-state']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .call(params2)
          ['notification-state'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionChatToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionChatToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionChatToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionChatToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/schedule',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionChatTokenSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['schedule']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['schedule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['schedule']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['schedule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .schedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionChatTokenSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['schedule']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['schedule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['schedule']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['schedule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .schedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/schedule', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionChatTokenSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['schedule']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['schedule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['schedule']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['schedule']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['schedule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['schedule']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['schedule']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['schedule']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['schedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .schedule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/schedule/{messageId}',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['schedule']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['schedule']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['schedule']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['schedule']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['schedule']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['schedule']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['schedule']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['schedule']
          >['post']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >['schedule']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >['schedule']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .schedule(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/schedule/{messageId}',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['schedule']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['schedule']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['schedule']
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
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['schedule']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['schedule']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['schedule']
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
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['schedule']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['schedule']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >['schedule']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >['schedule']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .schedule(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenShareKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['share']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/share',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionChatTokenShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['share']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['share']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['share']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenShareKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['share']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .share.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionChatTokenShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['share']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['share']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['share']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenShareKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['share']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .share.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenShareKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/share', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionChatTokenShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['share']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['share']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['share']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['share']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['share']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['share']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['share']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['share']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['share']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .share.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarizeKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/summarize', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['summarize']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['summarize']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['summarize']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['summarize']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['summarize']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['summarize']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['summarize']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['summarize']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['summarize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .summarize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
    >['context']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/context',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContext<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['context']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['context']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
      >['context']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextKey(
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
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['context']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)(params3)
          .context.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContext<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['context']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['context']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
      >['context']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextKey(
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
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['context']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)(params3)
          .context.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}',
    'PUT',
  ] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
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
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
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
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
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
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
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
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/reminder',
    params,
    params2,
    params3,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['reminder']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['reminder']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
      >['reminder']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['reminder']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)(params3)
          .reminder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['reminder']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['reminder']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
      >['reminder']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['reminder']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)(params3)
          .reminder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/reminder',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['reminder']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['reminder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['reminder']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['reminder']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['reminder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['reminder']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['reminder']['post']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['reminder']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['reminder']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)(params3)
          .reminder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/reminder',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['reminder']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['reminder']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['reminder']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['reminder']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['reminder']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['reminder']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['reminder']['delete']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['reminder']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['reminder']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)(params3)
          .reminder.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/upcoming-reminders',
    params,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionChatUpcomingReminders<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['chat']['upcoming-reminders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['chat']['upcoming-reminders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['chat']['upcoming-reminders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['chat']['upcoming-reminders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat['upcoming-reminders'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionChatUpcomingReminders<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['chat']['upcoming-reminders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['chat']['upcoming-reminders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['chat']['upcoming-reminders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['chat']['upcoming-reminders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat['upcoming-reminders'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenReadKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/read', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionChatTokenRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['read']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['read']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['read']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['read']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['read']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['read']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenReadKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/read', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['read']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['read']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['read']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['read']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['read']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['read']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['read']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['read']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['read']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .read.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['share']['overview']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/share/overview',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverview<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['share']['overview']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['share']['overview']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['share']['overview']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewKey(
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
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['share']['overview']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .share.overview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverview<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['share']['overview']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['share']['overview']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['share']['overview']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewKey(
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
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['share']['overview']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .share.overview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/pin',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['pin']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['pin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['pin']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['pin']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['pin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['pin']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['pin']['post']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['pin']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['pin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)(params3)
          .pin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/pin',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['pin']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['pin']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['pin']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['pin']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['pin']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['pin']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['pin']['delete']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['pin']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['pin']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)(params3)
          .pin.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelfKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/pin/self',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelf<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['pin']['self']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['pin']['self']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['pin']['self']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['pin']['self']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelfKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
            >['pin']['self']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['pin']['self']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
          >['pin']['self']['delete']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['pin']['self']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['pin']['self']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)(params3)
          .pin.self.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['mentions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/mentions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionChatTokenMentions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['mentions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['mentions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['mentions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['mentions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .mentions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionChatTokenMentions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['mentions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['mentions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['mentions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['mentions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .mentions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolderKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/attachment/folder',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolder<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['attachment']['folder']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['attachment']['folder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['attachment']['folder']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['attachment']['folder']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['attachment']['folder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['attachment']['folder']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['attachment']['folder']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['attachment']['folder']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['attachment']['folder']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .attachment.folder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/attachment',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['attachment']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['attachment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['attachment']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['attachment']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['attachment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['attachment']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['attachment']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['attachment']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['attachment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .attachment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionTagsKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags', params] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionTagsKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']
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
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionTagsTagIdKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags/{tagId}', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionTagsTagId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionTagsTagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .tags(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionTagsTagIdKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags/{tagId}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionTagsTagId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionTagsTagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .tags(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionTagsReorderKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags/reorder', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionTagsReorder<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['reorder']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['tags']['reorder']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['tags']['reorder']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['tags']['reorder']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionTagsReorderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['tags']['reorder']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['tags']['reorder']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['tags']['reorder']['put']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['tags']['reorder']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['tags']['reorder']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .tags.reorder.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsedKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags/{tagId}/collapsed', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsed<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
        >['collapsed']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
            >['collapsed']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
          >['collapsed']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
          >['collapsed']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
            >['collapsed']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
          >['collapsed']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
          >['collapsed']['put']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
              >['collapsed']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
              >['collapsed']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .tags(params2)
          .collapsed.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionFileFileIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']
  >[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/file/{fileId}', params, params2] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionFileFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionFileFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .file(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionFileFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionFileFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .file(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/publicshare/{shareToken}',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionPublicshareShareToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .publicshare(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionPublicshareShareToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .publicshare(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionGuestTokenNameKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/guest/{token}/name', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionGuestTokenName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['guest']
        >['name']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['guest']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['guest']
            >['name']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['guest']
          >['name']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['guest']
          >['name']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionGuestTokenNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['guest']
            >['name']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['guest']
          >['name']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['guest']
          >['name']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['guest']
              >['name']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['guest']
              >['name']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .guest(params2)
          .name.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/{token}',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['live-transcription']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['live-transcription']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['post']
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
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['live-transcription']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['live-transcription']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['live-transcription'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/{token}',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['live-transcription']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['live-transcription']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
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
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['live-transcription']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['live-transcription']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['live-transcription'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/languages',
    params,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['live-transcription']['languages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['live-transcription']['languages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['live-transcription']['languages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['live-transcription']['languages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['live-transcription'].languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['live-transcription']['languages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['live-transcription']['languages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['live-transcription']['languages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['live-transcription']['languages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['live-transcription'].languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/translation-languages',
    params,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['live-transcription']['translation-languages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['live-transcription']['translation-languages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['live-transcription']['translation-languages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['live-transcription']['translation-languages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['live-transcription']['translation-languages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['live-transcription']['translation-languages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['live-transcription']['translation-languages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['live-transcription']['translation-languages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['live-transcription']['translation-languages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['live-transcription']['translation-languages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguageKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/{token}/language',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
        >['language']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['live-transcription']
            >['language']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['language']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['language']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['live-transcription']
            >['language']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['language']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['language']['post']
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
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['live-transcription']
              >['language']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['live-transcription']
              >['language']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['live-transcription'](params2)
          .language.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguageKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/{token}/target-language',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
        >['target-language']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['live-transcription']
            >['target-language']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['target-language']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['target-language']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['live-transcription']
            >['target-language']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['target-language']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['target-language']['post']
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
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['live-transcription']
              >['target-language']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['live-transcription']
              >['target-language']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['live-transcription'](params2)
          ['target-language'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionMatrixAccountKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account', params] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionMatrixAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['account']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionMatrixAccountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionMatrixAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['account']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionMatrixAccountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAccountKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionMatrixAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['put']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.account.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionMatrixAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['post']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.account.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['delete']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.account.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheckKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/check', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['check']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['check']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['check']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['check']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['check']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['check']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['check']['post']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['check']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['check']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.account.check.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/verification',
    params,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['verification']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['verification']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['account']['verification']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['verification']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.account.verification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['verification']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['verification']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['account']['verification']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['verification']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.account.verification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/verification',
    'PUT',
  ] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['verification']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['verification']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['verification']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['verification']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['verification']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['verification']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['verification']['put']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['verification']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['verification']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.account.verification.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/verification',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['verification']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['verification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['verification']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['verification']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['verification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['verification']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['verification']['post']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['verification']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['verification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.account.verification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/verification',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['verification']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['verification']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['verification']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['verification']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['verification']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['verification']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['verification']['delete']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['verification']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['verification']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.account.verification.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackupKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/backup', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackup<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['backup']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['backup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['backup']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['backup']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['account']['backup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['backup']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['account']['backup']['post']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['backup']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['account']['backup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.account.backup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['matrix']['directory']['rooms']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/directory/rooms',
    params,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRooms<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['directory']['rooms']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['directory']['rooms']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['directory']['rooms']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['directory']['rooms']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.directory.rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRooms<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['directory']['rooms']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['directory']['rooms']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['directory']['rooms']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['directory']['rooms']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.directory.rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['matrix']['directory']['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/directory/users',
    params,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['directory']['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['directory']['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['directory']['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['directory']['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.directory.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['directory']['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['directory']['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['directory']['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['directory']['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.directory.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/invite/{id}', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionMatrixInviteId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
          >['post']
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
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['matrix']['invite']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['matrix']['invite']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.invite(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/invite/{id}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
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
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['matrix']['invite']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['matrix']['invite']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.invite(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixRoomKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/room', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionMatrixRoom<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['room']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['room']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['room']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['room']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionMatrixRoomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['room']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['room']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['room']['post']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['room']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['room']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.room.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoinKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/room/join', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['room']['join']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['room']['join']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['room']['join']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['room']['join']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['room']['join']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['room']['join']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['room']['join']['post']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['room']['join']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['room']['join']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.room.join.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionBridgeTokenKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge/{token}',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionBridgeToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionBridgeTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bridge(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionBridgeToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionBridgeTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bridge(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionBridgeTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge/{token}', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionBridgeToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionBridgeTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bridge(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBridgeTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge/{token}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionBridgeToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionBridgeTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bridge(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge/{token}/process',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
        >['process']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
            >['process']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
      >['process']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
            >['process']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bridge(params2)
          .process.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
        >['process']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
            >['process']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
      >['process']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
            >['process']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bridge(params2)
          .process.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionPollToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
          >['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .poll(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}/draft/{pollId}',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
          >['draft']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>['draft']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
              >['draft']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
            >['draft']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
            >['draft']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
              >['draft']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
            >['draft']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
            >['draft']
          >['post']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
                >['draft']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
                >['draft']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .poll(params2)
          .draft(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}/drafts',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionPollTokenDrafts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
        >['drafts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
            >['drafts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
      >['drafts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
            >['drafts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .poll(params2)
          .drafts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionPollTokenDrafts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
        >['drafts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
            >['drafts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
      >['drafts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
            >['drafts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .poll(params2)
          .drafts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}/{pollId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .poll(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .poll(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}/{pollId}', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
          >['post']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
                >
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
                >
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .poll(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}/{pollId}',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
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
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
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
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
                >
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
                >
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .poll(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
    >['export']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}/{pollId}/export/{format}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
          >['export']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
    >['export']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
                >
              >['export']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
        >['export']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatKey(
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
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
                >
              >['export']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .poll(params2)(params3)
          .export(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
          >['export']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
    >['export']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
                >
              >['export']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
        >['export']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatKey(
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
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
                >
              >['export']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .poll(params2)(params3)
          .export(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionPresetsRoomKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/presets/room', params] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionPresetsRoom<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['presets']['room']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['presets']['room']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['presets']['room']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionPresetsRoomKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['presets']['room']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .presets.room.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionPresetsRoom<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['presets']['room']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['presets']['room']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['presets']['room']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionPresetsRoomKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['presets']['room']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .presets.room.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionPublicshareauthKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/publicshareauth', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionPublicshareauth<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['publicshareauth']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['publicshareauth']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['publicshareauth']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['publicshareauth']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionPublicshareauthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['publicshareauth']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['publicshareauth']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['publicshareauth']['post']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['publicshareauth']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['publicshareauth']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .publicshareauth.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/reaction/{token}/{messageId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdKey(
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .reaction(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdKey(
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .reaction(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/reaction/{token}/{messageId}',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
              >
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
            >
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
            >
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
              >
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
            >
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
            >
          >['post']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
                >
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
                >
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .reaction(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/reaction/{token}/{messageId}',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
              >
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
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
            >
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
            >
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
              >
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
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
            >
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
            >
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
                >
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
                >
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .reaction(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRecordingToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .recording(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRecordingToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .recording(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotificationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}/notification',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
        >['notification']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
            >['notification']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['notification']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['notification']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
            >['notification']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['notification']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['notification']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
              >['notification']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
              >['notification']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .recording(params2)
          .notification.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetryKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}/retry',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
        >['retry']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
            >['retry']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['retry']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['retry']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
            >['retry']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['retry']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['retry']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
              >['retry']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
              >['retry']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .recording(params2)
          .retry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChatKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}/share-chat',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
        >['share-chat']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
            >['share-chat']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['share-chat']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['share-chat']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
            >['share-chat']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['share-chat']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['share-chat']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
              >['share-chat']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
              >['share-chat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .recording(params2)
          ['share-chat'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionRoomKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room', params, keyArgs] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionRoom<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionRoom<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoom<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']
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
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionListedRoomKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/listed-room', params, keyArgs] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionListedRoom<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionListedRoomKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['listed-room'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionListedRoom<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionListedRoomKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          ['listed-room'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/breakout-rooms',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRooms<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['breakout-rooms']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['breakout-rooms']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['breakout-rooms']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['breakout-rooms']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['breakout-rooms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRooms<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['breakout-rooms']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['breakout-rooms']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['breakout-rooms']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['breakout-rooms']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['breakout-rooms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}', params, params2] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionRoomToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionRoomToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionRoomToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/note-to-self', params] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelf<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['room']['note-to-self']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['room']['note-to-self']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['room']['note-to-self']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['room']['note-to-self']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room['note-to-self'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelf<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['room']['note-to-self']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['room']['note-to-self']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['room']['note-to-self']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['room']['note-to-self']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room['note-to-self'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/favorite', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavorite<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['favorite']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['favorite']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['favorite']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['favorite']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['favorite']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['favorite']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['favorite']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['favorite']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['favorite']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .favorite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/favorite',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavorite<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['favorite']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['favorite']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['favorite']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['favorite']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['favorite']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['favorite']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['favorite']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['favorite']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['favorite']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .favorite.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/notify', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotify<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['notify']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['notify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['notify']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['notify']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['notify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['notify']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['notify']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['notify']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['notify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .notify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCallsKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/notify-calls',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCalls<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['notify-calls']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['notify-calls']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['notify-calls']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['notify-calls']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCallsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['notify-calls']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['notify-calls']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['notify-calls']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['notify-calls']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['notify-calls']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['notify-calls'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescriptionKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/description',
    'PUT',
  ] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescription<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['description']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['description']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['description']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['description']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['description']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['description']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['description']['put']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['description']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['description']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .description.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObjectKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/object', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['object']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['object']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['object']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['object']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['object']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['object']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['object']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['object']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['object']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .object.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
    >['participants']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['participants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['participants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsKey(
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
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['participants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['participants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsKey(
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
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants',
    'PUT',
  ] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['participants']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['put']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['participants']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['participants']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .participants.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['participants']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['participants']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['participants']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .participants.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
    >['breakout-rooms']['participants']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/breakout-rooms/participants',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['breakout-rooms']['participants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['breakout-rooms']['participants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['breakout-rooms']['participants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsKey(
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
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['breakout-rooms']['participants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['breakout-rooms'].participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['breakout-rooms']['participants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['breakout-rooms']['participants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['breakout-rooms']['participants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsKey(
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
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['breakout-rooms']['participants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['breakout-rooms'].participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelfKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants/self',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelf<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['participants']['self']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['self']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['self']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['self']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelfKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['self']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['self']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['self']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['participants']['self']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['participants']['self']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .participants.self.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/attendees',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendees<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['attendees']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['attendees']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['attendees']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['attendees']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['attendees']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['attendees']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['attendees']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['attendees']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['attendees']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .attendees.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/public', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublic<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['public']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['public']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['public']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['public']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['public']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['public']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['public']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['public']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['public']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .public.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/public', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublic<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['public']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['public']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['public']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['public']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['public']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['public']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['public']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['public']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['public']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .public.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnlyKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/read-only', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnly<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['read-only']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['read-only']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['read-only']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['read-only']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnlyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['read-only']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['read-only']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['read-only']['put']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['read-only']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['read-only']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['read-only'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenListableKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/listable', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionRoomTokenListable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['listable']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['listable']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['listable']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['listable']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenListableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['listable']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['listable']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['listable']['put']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['listable']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['listable']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .listable.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissionsKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/mention-permissions',
    'PUT',
  ] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['mention-permissions']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['mention-permissions']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['mention-permissions']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['mention-permissions']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['mention-permissions']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['mention-permissions']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['mention-permissions']['put']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['mention-permissions']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['mention-permissions']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['mention-permissions'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenPasswordKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/password', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionRoomTokenPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['password']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['password']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['password']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['password']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['password']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['password']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['password']['put']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['password']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['password']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .password.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/archive', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['archive']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['archive']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['archive']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['archive']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['archive']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['archive']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['archive']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['archive']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/archive', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['archive']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['archive']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['archive']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['archive']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['archive']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['archive']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['archive']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['archive']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['archive']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .archive.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/preserve', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserve<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['preserve']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['preserve']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['preserve']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['preserve']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['preserve']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['preserve']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['preserve']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['preserve']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['preserve']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .preserve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/preserve',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserve<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['preserve']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['preserve']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['preserve']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['preserve']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['preserve']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['preserve']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['preserve']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['preserve']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['preserve']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .preserve.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenTagsKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/tags', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenTags<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['tags']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['tags']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['tags']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['tags']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['tags']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['tags']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['tags']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['tags']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['tags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/important', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportant<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['important']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['important']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['important']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['important']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['important']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['important']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['important']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['important']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['important']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .important.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/important',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportant<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['important']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['important']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['important']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['important']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['important']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['important']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['important']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['important']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['important']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .important.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/sensitive', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['sensitive']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['sensitive']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['sensitive']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['sensitive']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['sensitive']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['sensitive']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['sensitive']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['sensitive']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['sensitive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .sensitive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/sensitive',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['sensitive']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['sensitive']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['sensitive']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['sensitive']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['sensitive']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['sensitive']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['sensitive']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['sensitive']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['sensitive']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .sensitive.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants/active',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['participants']['active']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['active']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['active']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['active']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['active']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['active']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['active']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['participants']['active']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['participants']['active']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .participants.active.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants/active',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['participants']['active']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['active']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['active']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['active']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['active']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['active']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['active']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['participants']['active']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['participants']['active']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .participants.active.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsStateKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants/state',
    'PUT',
  ] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['participants']['state']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['state']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['state']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['state']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['state']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['state']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['state']['put']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['participants']['state']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['participants']['state']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .participants.state.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/moderators',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenModerators<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['moderators']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['moderators']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['moderators']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['moderators']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['moderators']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['moderators']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['moderators']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['moderators']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['moderators']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .moderators.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/moderators',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModerators<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['moderators']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['moderators']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['moderators']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['moderators']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['moderators']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['moderators']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['moderators']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['moderators']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['moderators']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .moderators.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsModeKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/permissions/{mode}',
    'PUT',
  ] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsMode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['permissions']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
    >['permissions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['permissions']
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
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['permissions']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['permissions']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsModeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['permissions']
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
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['permissions']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['permissions']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
                >['permissions']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
                >['permissions']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .permissions(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/attendees/permissions',
    'PUT',
  ] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['attendees']['permissions']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['attendees']['permissions']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['attendees']['permissions']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['attendees']['permissions']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['attendees']['permissions']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['attendees']['permissions']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['attendees']['permissions']['put']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['attendees']['permissions']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['attendees']['permissions']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .attendees.permissions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAllKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/attendees/permissions/all',
    'PUT',
  ] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['attendees']['permissions']['all']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['attendees']['permissions']['all']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['attendees']['permissions']['all']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['attendees']['permissions']['all']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['attendees']['permissions']['all']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['attendees']['permissions']['all']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['attendees']['permissions']['all']['put']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['attendees']['permissions']['all']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['attendees']['permissions']['all']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .attendees.permissions.all.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobbyKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/webinar/lobby',
    'PUT',
  ] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobby<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['webinar']['lobby']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['webinar']['lobby']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['webinar']['lobby']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['webinar']['lobby']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobbyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['webinar']['lobby']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['webinar']['lobby']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['webinar']['lobby']['put']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['webinar']['lobby']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['webinar']['lobby']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .webinar.lobby.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSipKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/webinar/sip',
    'PUT',
  ] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSip<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['webinar']['sip']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['webinar']['sip']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['webinar']['sip']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['webinar']['sip']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['webinar']['sip']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['webinar']['sip']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['webinar']['sip']['put']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['webinar']['sip']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['webinar']['sip']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .webinar.sip.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsentKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/recording-consent',
    'PUT',
  ] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['recording-consent']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['recording-consent']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['recording-consent']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['recording-consent']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['recording-consent']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['recording-consent']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['recording-consent']['put']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['recording-consent']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['recording-consent']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['recording-consent'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitationsKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants/resend-invitations',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['participants']['resend-invitations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['resend-invitations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['resend-invitations']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['resend-invitations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['participants']['resend-invitations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['resend-invitations']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['participants']['resend-invitations']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['participants']['resend-invitations']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['participants']['resend-invitations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .participants['resend-invitations'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpirationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/message-expiration',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpiration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['message-expiration']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['message-expiration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['message-expiration']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['message-expiration']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpirationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['message-expiration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['message-expiration']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['message-expiration']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['message-expiration']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['message-expiration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['message-expiration'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmailsKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/import-emails',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['import-emails']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['import-emails']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['import-emails']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['import-emails']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['import-emails']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['import-emails']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['import-emails']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['import-emails']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['import-emails']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['import-emails'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/capabilities',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilities<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['capabilities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['capabilities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['capabilities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['capabilities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .capabilities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilities<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['capabilities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['capabilities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['capabilities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['capabilities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .capabilities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeetingKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/meeting', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeeting<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['meeting']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['meeting']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['meeting']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['meeting']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeetingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['meeting']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['meeting']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['meeting']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['meeting']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['meeting']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .meeting.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/mute', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMute<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['mute']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['mute']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['mute']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['mute']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['mute']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['mute']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['mute']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['mute']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['mute']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .mute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/mute', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMute<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['mute']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['mute']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['mute']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['mute']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['mute']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['mute']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['mute']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['mute']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['mute']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .mute.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionSettingsUserKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/settings/user', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionSettingsUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['settings']['user']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['settings']['user']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['settings']['user']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['settings']['user']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionSettingsUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['settings']['user']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['settings']['user']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['settings']['user']['post']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['settings']['user']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['settings']['user']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .settings.user.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['signaling']['settings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/signaling/settings',
    params,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionSignalingSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['signaling']['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['signaling']['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['signaling']['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['signaling']['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .signaling.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionSignalingSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['signaling']['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['signaling']['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['signaling']['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['signaling']['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .signaling.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionSignalingTokenKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/signaling/{token}',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionSignalingToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionSignalingTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .signaling(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionSignalingToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionSignalingTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .signaling(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionSignalingTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/signaling/{token}', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionSignalingToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionSignalingTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
          >['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .signaling(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedTempUserAvatarKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/temp-user-avatar', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedTempUserAvatar<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedTempUserAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']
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
              (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed['temp-user-avatar'].post(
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

export function getDeleteOcsV2PhpAppsSpreedTempUserAvatarKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/temp-user-avatar', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedTempUserAvatar<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedTempUserAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']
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
              (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed['temp-user-avatar'].delete(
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

export function getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['threads']['recent']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/threads/recent',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['threads']['recent']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['threads']['recent']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['threads']['recent']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentKey(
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
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['threads']['recent']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .threads.recent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['threads']['recent']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['threads']['recent']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['threads']['recent']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentKey(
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
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['threads']['recent']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .threads.recent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['chat']['subscribed-threads']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/subscribed-threads',
    params,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreads<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['chat']['subscribed-threads']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['chat']['subscribed-threads']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['chat']['subscribed-threads']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['chat']['subscribed-threads']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat['subscribed-threads'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreads<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['chat']['subscribed-threads']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['chat']['subscribed-threads']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['chat']['subscribed-threads']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['chat']['subscribed-threads']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat['subscribed-threads'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['threads']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/threads/{threadId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['threads']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['threads']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['threads']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['threads']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdKey(params, params2, params3)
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['threads']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .threads(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['threads']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['threads']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['threads']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['threads']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdKey(params, params2, params3)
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['threads']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .threads(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/threads/{threadId}',
    'PUT',
  ] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['threads']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['threads']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['threads']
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
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['threads']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['threads']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['threads']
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
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['threads']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['threads']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >['threads']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >['threads']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .threads(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotifyKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/threads/{messageId}/notify',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotify<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
          >['threads']
        >['notify']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['threads']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['threads']
            >['notify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['threads']
          >['notify']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['threads']
          >['notify']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
              >['threads']
            >['notify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['threads']
          >['notify']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
            >['threads']
          >['notify']['post']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >['threads']
              >['notify']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >['threads']
              >['notify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .chat(params2)
          .threads(params3)
          .notify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['proxy']['new']['user-avatar']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['proxy']['new']['user-avatar']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/proxy/new/user-avatar/{size}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['proxy']['new']['user-avatar']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['proxy']['new']['user-avatar']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['proxy']['new']['user-avatar']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['proxy']['new']['user-avatar']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeKey(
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['proxy']['new']['user-avatar']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .proxy.new['user-avatar'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['proxy']['new']['user-avatar']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['proxy']['new']['user-avatar']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['proxy']['new']['user-avatar']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['proxy']['new']['user-avatar']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeKey(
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['proxy']['new']['user-avatar']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .proxy.new['user-avatar'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['proxy']['new']['user-avatar']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['proxy']['new']['user-avatar']
    >['dark']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/proxy/new/user-avatar/{size}/dark',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDark<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['proxy']['new']['user-avatar']
        >['dark']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['proxy']['new']['user-avatar']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['proxy']['new']['user-avatar']
            >['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['proxy']['new']['user-avatar']
      >['dark']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkKey(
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['proxy']['new']['user-avatar']
            >['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .proxy.new['user-avatar'](params2)
          .dark.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDark<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['proxy']['new']['user-avatar']
        >['dark']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['proxy']['new']['user-avatar']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['proxy']['new']['user-avatar']
            >['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['proxy']['new']['user-avatar']
      >['dark']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkKey(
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['proxy']['new']['user-avatar']
            >['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .proxy.new['user-avatar'](params2)
          .dark.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
    >['user-avatar']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
      >['user-avatar']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/proxy/{token}/user-avatar/{size}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
          >['user-avatar']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
    >['user-avatar']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
              >['user-avatar']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
        >['user-avatar']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeKey(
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
              >['user-avatar']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .proxy(params2)
          ['user-avatar'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
          >['user-avatar']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
    >['user-avatar']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
              >['user-avatar']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
        >['user-avatar']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeKey(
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
              >['user-avatar']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .proxy(params2)
          ['user-avatar'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
    >['user-avatar']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
      >['user-avatar']
    >['dark']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/proxy/{token}/user-avatar/{size}/dark',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDark<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
          >['user-avatar']
        >['dark']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
    >['user-avatar']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
              >['user-avatar']
            >['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
        >['user-avatar']
      >['dark']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkKey(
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
              >['user-avatar']
            >['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .proxy(params2)
          ['user-avatar'](params3)
          .dark.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDark<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
          >['user-avatar']
        >['dark']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
    >['user-avatar']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
              >['user-avatar']
            >['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
        >['user-avatar']
      >['dark']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkKey(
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
              >['user-avatar']
            >['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .proxy(params2)
          ['user-avatar'](params3)
          .dark.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/federation/invitation/{id}',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionFederationInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['federation']['invitation']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['federation']['invitation']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['federation']['invitation']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['federation']['invitation']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['federation']['invitation']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['federation']['invitation']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['federation']['invitation']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['federation']['invitation']
          >['post']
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
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['federation']['invitation']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['federation']['invitation']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .federation.invitation(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/federation/invitation/{id}',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['federation']['invitation']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['federation']['invitation']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['federation']['invitation']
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
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['federation']['invitation']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['federation']['invitation']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['federation']['invitation']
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
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['federation']['invitation']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['federation']['invitation']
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
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['federation']['invitation']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['federation']['invitation']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .federation.invitation(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionFederationInvitationKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/federation/invitation', params] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionFederationInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['federation']['invitation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['federation']['invitation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['federation']['invitation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionFederationInvitationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['federation']['invitation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .federation.invitation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionFederationInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['federation']['invitation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['federation']['invitation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['federation']['invitation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionFederationInvitationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['federation']['invitation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .federation.invitation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/federation/active',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['federation']['active']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['federation']['active']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['federation']['active']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['federation']['active']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['federation']['active']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['federation']['active']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['federation']['active']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['federation']['active']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['federation']['active']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .federation.active.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/federation/active',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['federation']['active']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['federation']['active']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['federation']['active']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['federation']['active']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['federation']['active']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['federation']['active']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['federation']['active']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['federation']['active']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['federation']['active']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .federation.active.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenMessageKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}/message', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionBotTokenMessage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
        >['message']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
            >['message']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
          >['message']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
          >['message']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
            >['message']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
          >['message']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
          >['message']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
              >['message']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
              >['message']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bot(params2)
          .message.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}/reaction/{messageId}',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
          >['reaction']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
    >['reaction']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
              >['reaction']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
            >['reaction']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
            >['reaction']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
              >['reaction']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
            >['reaction']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
            >['reaction']
          >['post']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
                >['reaction']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
                >['reaction']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bot(params2)
          .reaction(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}/reaction/{messageId}',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
          >['reaction']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
    >['reaction']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
              >['reaction']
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
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
            >['reaction']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
            >['reaction']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
              >['reaction']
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
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
            >['reaction']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
            >['reaction']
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
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
                >['reaction']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
                >['reaction']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bot(params2)
          .reaction(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBotAskFeaturesKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/ask-features', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionBotAskFeatures<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['bot']['ask-features']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['bot']['ask-features']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['bot']['ask-features']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['bot']['ask-features']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionBotAskFeaturesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['bot']['ask-features']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['bot']['ask-features']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['bot']['ask-features']['post']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['bot']['ask-features']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['bot']['ask-features']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bot['ask-features'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionBotAdminKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/admin', params] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionBotAdmin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']['admin']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['bot']['admin']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']['admin']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionBotAdminKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['bot']['admin']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bot.admin.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionBotAdmin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']['admin']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['bot']['admin']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']['admin']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionBotAdminKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['bot']['admin']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bot.admin.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['certificate']['expiration']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/certificate/expiration',
    params,
    keyArgs,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionCertificateExpiration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['certificate']['expiration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['certificate']['expiration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['certificate']['expiration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['certificate']['expiration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .certificate.expiration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionCertificateExpiration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['certificate']['expiration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['certificate']['expiration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['certificate']['expiration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['certificate']['expiration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .certificate.expiration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrialKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/hostedsignalingserver/requesttrial',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrial<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['hostedsignalingserver']['requesttrial']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['hostedsignalingserver']['requesttrial']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['hostedsignalingserver']['requesttrial']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['hostedsignalingserver']['requesttrial']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrialKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['hostedsignalingserver']['requesttrial']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['hostedsignalingserver']['requesttrial']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['hostedsignalingserver']['requesttrial']['post']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['hostedsignalingserver']['requesttrial']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['hostedsignalingserver']['requesttrial']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .hostedsignalingserver.requesttrial.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDeleteKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/hostedsignalingserver/delete',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDelete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['hostedsignalingserver']['delete']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['hostedsignalingserver']['delete']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['hostedsignalingserver']['delete']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['hostedsignalingserver']['delete']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['hostedsignalingserver']['delete']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['hostedsignalingserver']['delete']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['hostedsignalingserver']['delete']['delete']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['hostedsignalingserver']['delete']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['hostedsignalingserver']['delete']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .hostedsignalingserver.delete.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/admin/homeserver',
    params,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserver<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['admin']['homeserver']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['admin']['homeserver']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.admin.homeserver.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserver<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['admin']['homeserver']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['admin']['homeserver']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.admin.homeserver.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/admin/homeserver',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserver<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['admin']['homeserver']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['admin']['homeserver']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['admin']['homeserver']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['admin']['homeserver']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['admin']['homeserver']['post']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['admin']['homeserver']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['admin']['homeserver']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.admin.homeserver.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/admin/homeserver/{id}',
    'PUT',
  ] as const
}

export function usePutOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['admin']['homeserver']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['matrix']['admin']['homeserver']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['admin']['homeserver']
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
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['admin']['homeserver']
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
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']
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
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['matrix']['admin']['homeserver']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['matrix']['admin']['homeserver']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.admin.homeserver(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/admin/homeserver/{id}',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['admin']['homeserver']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['matrix']['admin']['homeserver']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['admin']['homeserver']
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
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['admin']['homeserver']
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
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']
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
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['matrix']['admin']['homeserver']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['matrix']['admin']['homeserver']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.admin.homeserver(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTestKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/admin/homeserver/{id}/test',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTest<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['matrix']['admin']['homeserver']
        >['test']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['matrix']['admin']['homeserver']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['admin']['homeserver']
            >['test']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']
          >['test']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']
          >['test']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['matrix']['admin']['homeserver']
            >['test']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']
          >['test']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['matrix']['admin']['homeserver']
          >['test']['post']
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
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['matrix']['admin']['homeserver']
              >['test']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['matrix']['admin']['homeserver']
              >['test']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .matrix.admin.homeserver(params2)
          .test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionBridgeVersionKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge/version', params] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionBridgeVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['bridge']['version']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['bridge']['version']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['version']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionBridgeVersionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['bridge']['version']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bridge.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionBridgeVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['bridge']['version']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['bridge']['version']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['version']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionBridgeVersionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['bridge']['version']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bridge.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBridgeKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionBridge<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionBridgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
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
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .bridge.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']['welcome']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/welcome/{serverId}',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']['welcome']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']['welcome']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['recording']['welcome']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']['welcome']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdKey(params, params2)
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['recording']['welcome']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .recording.welcome(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']['welcome']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']['welcome']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['recording']['welcome']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']['welcome']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdKey(params, params2)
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['recording']['welcome']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .recording.welcome(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionSettingsSipKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/settings/sip', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionSettingsSip<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['settings']['sip']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['settings']['sip']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['settings']['sip']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['settings']['sip']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionSettingsSipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['settings']['sip']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['settings']['sip']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['settings']['sip']['post']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['settings']['sip']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['settings']['sip']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .settings.sip.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']['welcome']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/signaling/welcome/{serverId}',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']['welcome']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']['welcome']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['signaling']['welcome']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']['welcome']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdKey(params, params2)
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['signaling']['welcome']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .signaling.welcome(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']['welcome']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']['welcome']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['signaling']['welcome']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']['welcome']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdKey(params, params2)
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['signaling']['welcome']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .signaling.welcome(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingBackendKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/backend', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRecordingBackend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['recording']['backend']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['recording']['backend']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['recording']['backend']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['recording']['backend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRecordingBackendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['recording']['backend']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['recording']['backend']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['recording']['backend']['post']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['recording']['backend']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['recording']['backend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .recording.backend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUploadKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}/request-upload',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUpload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
        >['request-upload']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
            >['request-upload']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['request-upload']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['request-upload']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
            >['request-upload']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['request-upload']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['request-upload']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
              >['request-upload']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
              >['request-upload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .recording(params2)
          ['request-upload'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStoreKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}/store',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
        >['store']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
            >['store']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['store']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['store']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
            >['store']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['store']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
          >['store']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
              >['store']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
              >['store']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .recording(params2)
          .store.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']>['pin']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/pin/{pin}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['pin']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']>['pin']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['pin']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['pin']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinKey(params, params2, params3)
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['pin']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .pin(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['pin']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']>['pin']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['pin']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['pin']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinKey(params, params2, params3)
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['pin']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          .pin(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialinKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/verify-dialin',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['verify-dialin']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['verify-dialin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['verify-dialin']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['verify-dialin']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['verify-dialin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['verify-dialin']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['verify-dialin']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['verify-dialin']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['verify-dialin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['verify-dialin'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialInKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/direct-dial-in', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialIn<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['room']['direct-dial-in']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['room']['direct-dial-in']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['room']['direct-dial-in']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['room']['direct-dial-in']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialInKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['room']['direct-dial-in']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['room']['direct-dial-in']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['room']['direct-dial-in']['post']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['room']['direct-dial-in']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['room']['direct-dial-in']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room['direct-dial-in'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialoutKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/verify-dialout',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialout<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['verify-dialout']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['verify-dialout']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['verify-dialout']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['verify-dialout']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['verify-dialout']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['verify-dialout']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['verify-dialout']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['verify-dialout']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['verify-dialout']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['verify-dialout'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialInKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/open-dial-in',
    'POST',
  ] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialIn<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['open-dial-in']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['open-dial-in']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['open-dial-in']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['open-dial-in']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialInKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['open-dial-in']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['open-dial-in']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['open-dial-in']['post']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['open-dial-in']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['open-dial-in']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['open-dial-in'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialoutKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/rejected-dialout',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialout<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['rejected-dialout']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['rejected-dialout']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['rejected-dialout']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['rejected-dialout']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
            >['rejected-dialout']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['rejected-dialout']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
          >['rejected-dialout']['delete']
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
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['rejected-dialout']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
              >['rejected-dialout']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .room(params2)
          ['rejected-dialout'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionSignalingBackendKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/signaling/backend', 'POST'] as const
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionSignalingBackend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['signaling']['backend']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['signaling']['backend']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['signaling']['backend']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['signaling']['backend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSpreedApiApiVersionSignalingBackendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['api']
            >['signaling']['backend']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['signaling']['backend']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['spreed']['api']
          >['signaling']['backend']['post']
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
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['signaling']['backend']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['signaling']['backend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.spreed
          .api(params)
          .signaling.backend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
