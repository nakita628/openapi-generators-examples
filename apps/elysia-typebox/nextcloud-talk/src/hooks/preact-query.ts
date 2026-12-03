import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['avatar']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
    >['avatar']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .avatar.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['avatar']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['avatar']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['avatar']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['avatar']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/avatar', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .avatar.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/avatar', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .avatar.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmojiMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/avatar/emoji',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmojiMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmojiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .avatar.emoji.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmojiMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['avatar']['dark']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
    >['avatar']['dark']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .avatar.dark.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDark<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['avatar']['dark']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['avatar']['dark']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDark<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['avatar']['dark']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['avatar']['dark']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeQueryOptions<
  TData = Extract<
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
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['matrix-avatar']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        ['matrix-avatar'](params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSize<
  TData = Extract<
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['matrix-avatar']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSize<
  TData = Extract<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['matrix-avatar']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionBanTokenQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/ban/{token}', params, params2] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionBanTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBanTokenQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionBanTokenQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .ban(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionBanToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBanTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionBanTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionBanToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBanTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionBanTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBanTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/ban/{token}', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBanTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionBanTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .ban(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionBanTokenMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/ban/{token}/{banId}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .ban(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['ban']
                >
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionBotTokenQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}', params, params2] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionBotTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBotTokenQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionBotTokenQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .bot(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionBotToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBotTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionBotTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionBotToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBotTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionBotTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}/{botId}', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .bot(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
                >
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}/{botId}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .bot(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
                >
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['breakout-rooms'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['breakout-rooms'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcastMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/broadcast',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcastMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['breakout-rooms'](params2)
        .broadcast.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcastMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendeesMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/attendees',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendeesMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['breakout-rooms'](params2)
        .attendees.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendeesMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/request-assistance',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['breakout-rooms'](params2)
        ['request-assistance'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/request-assistance',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['breakout-rooms'](params2)
        ['request-assistance'].delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/rooms',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['breakout-rooms'](params2)
        .rooms.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/rooms',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['breakout-rooms'](params2)
        .rooms.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitchMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/switch',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitchMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['breakout-rooms'](params2)
        .switch.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['breakout-rooms']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitchMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionDashboardEventsQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/dashboard/events', params] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionDashboardEventsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['dashboard']['events']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['dashboard']['events']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionDashboardEventsQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionDashboardEventsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .dashboard.events.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionDashboardEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['dashboard']['events']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionDashboardEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['dashboard']['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionDashboardEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionDashboardEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['dashboard']['events']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionDashboardEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['dashboard']['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionDashboardEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['mutual-events']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
    >['mutual-events']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        ['mutual-events'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['mutual-events']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['mutual-events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['mutual-events']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['mutual-events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionCallTokenQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}', params, params2] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionCallTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionCallTokenQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionCallTokenQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .call(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionCallToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionCallTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionCallTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionCallToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionCallTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionCallTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionCallTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}', 'PUT'] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionCallTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionCallTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .call(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsSpreedApiApiVersionCallTokenMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .call(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionCallTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionCallTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionCallTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .call(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionCallTokenMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['download']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
    >['download']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .call(params2)
        .download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionCallTokenDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['download']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
      >['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionCallTokenDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['download']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
      >['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/federation', 'PUT'] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .call(params2)
        .federation.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/federation',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .call(params2)
        .federation.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/federation',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .call(params2)
        .federation.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/ring/{attendeeId}',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']>['ring']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .call(params2)
        .ring(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']>['ring']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/dialout/{attendeeId}',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeIdMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .call(params2)
        .dialout(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['notification-state']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
    >['notification-state']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .call(params2)
        ['notification-state'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationState<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['notification-state']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
      >['notification-state']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationState<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
        >['notification-state']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['call']
      >['notification-state']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionChatTokenQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionChatToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionChatToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['schedule']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['schedule']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .schedule.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionChatTokenSchedule<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['schedule']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['schedule']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionChatTokenSchedule<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['schedule']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['schedule']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/schedule', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .schedule.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/schedule/{messageId}',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .schedule(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/schedule/{messageId}',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .schedule(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['share']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['share']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .share.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionChatTokenShare<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['share']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['share']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionChatTokenShare<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['share']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['share']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenShareMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/share', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenShareMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .share.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenShareMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarizeMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/summarize', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarizeMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .summarize.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarizeMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['context']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
    >['context']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)(params3)
        .context.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContext<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['context']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['context']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
      >['context']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContext<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['context']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['context']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
      >['context']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}',
    'PUT',
  ] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['reminder']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
    >['reminder']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)(params3)
        .reminder.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['reminder']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['reminder']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
      >['reminder']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
        >['reminder']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['reminder']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
      >['reminder']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/reminder',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)(params3)
        .reminder.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['reminder']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/reminder',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)(params3)
        .reminder.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['reminder']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/upcoming-reminders',
    params,
  ] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['chat']['upcoming-reminders']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['chat']['upcoming-reminders']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat['upcoming-reminders'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionChatUpcomingReminders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['chat']['upcoming-reminders']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['chat']['upcoming-reminders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionChatUpcomingReminders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['chat']['upcoming-reminders']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['chat']['upcoming-reminders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenReadMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/read', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenReadMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .read.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenReadMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenReadMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/read', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenReadMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .read.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenReadMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['share']['overview']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['share']['overview']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .share.overview.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverview<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['share']['overview']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['share']['overview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverview<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['share']['overview']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['share']['overview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/pin',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)(params3)
        .pin.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['pin']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/pin',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)(params3)
        .pin.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['pin']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelfMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/pin/self',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelfMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)(params3)
        .pin.self.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
                >
              >['pin']['self']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelfMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['mentions']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['mentions']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .mentions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionChatTokenMentions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['mentions']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['mentions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionChatTokenMentions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['mentions']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['mentions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolderMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/attachment/folder',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolderMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .attachment.folder.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolderMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/attachment',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .attachment.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionTagsQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags', params] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionTagsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionTagsQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionTagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .tags.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionTags<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionTags<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionTagsMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionTagsMutationOptions<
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

export function getPutOcsV2PhpAppsSpreedApiApiVersionTagsTagIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags/{tagId}', 'PUT'] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionTagsTagIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .tags(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsSpreedApiApiVersionTagsTagIdMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionTagsTagIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags/{tagId}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionTagsTagIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .tags(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionTagsTagIdMutationOptions<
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

export function getPutOcsV2PhpAppsSpreedApiApiVersionTagsReorderMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags/reorder', 'PUT'] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionTagsReorderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['reorder']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['reorder']['put']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']['reorder']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionTagsReorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .tags.reorder.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsSpreedApiApiVersionTagsReorderMutationOptions<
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

export function getPutOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsedMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags/{tagId}/collapsed', 'PUT'] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsedMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .tags(params2)
        .collapsed.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['tags']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsedMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionFileFileIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']
  >[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/file/{fileId}', params, params2] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionFileFileIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionFileFileIdQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionFileFileIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .file(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionFileFileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionFileFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionFileFileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionFileFileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionFileFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['file']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionFileFileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .publicshare(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionPublicshareShareToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionPublicshareShareToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['publicshare']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionGuestTokenNameMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/guest/{token}/name', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionGuestTokenNameMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['guest']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionGuestTokenNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .guest(params2)
        .name.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['guest']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionGuestTokenNameMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/{token}',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['live-transcription'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        {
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/{token}',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['live-transcription'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        {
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/languages',
    params,
  ] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['live-transcription']['languages']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['live-transcription']['languages']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['live-transcription'].languages.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['live-transcription']['languages']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['live-transcription']['languages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['live-transcription']['languages']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['live-transcription']['languages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/translation-languages',
    params,
  ] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['live-transcription']['translation-languages']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['live-transcription']['translation-languages']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesQueryKey
    >
  >({
    queryKey:
      getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['live-transcription']['translation-languages'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['live-transcription']['translation-languages']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['live-transcription']['translation-languages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['live-transcription']['translation-languages']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['live-transcription']['translation-languages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguageMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/{token}/language',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguageMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['language']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['live-transcription'](params2)
        .language.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        {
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguageMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguageMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/{token}/target-language',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguageMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
          >['target-language']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['live-transcription'](params2)
        ['target-language'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['live-transcription']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        {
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguageMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account', params] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['account']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.account.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionMatrixAccount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['account']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionMatrixAccount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['account']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAccountMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account', 'PUT'] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAccountMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.account.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAccountMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.account.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.account.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheckMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/check', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheckMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.account.check.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheckMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/verification',
    params,
  ] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['verification']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['matrix']['account']['verification']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.account.verification.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['verification']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['account']['verification']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['account']['verification']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['account']['verification']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/verification',
    'PUT',
  ] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.account.verification.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/verification',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.account.verification.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/verification',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.account.verification.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackupMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/backup', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackupMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.account.backup.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackupMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['directory']['rooms']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['matrix']['directory']['rooms']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.directory.rooms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRooms<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['directory']['rooms']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['directory']['rooms']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRooms<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['directory']['rooms']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['directory']['rooms']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['directory']['users']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['matrix']['directory']['users']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.directory.users.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['directory']['users']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['directory']['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['directory']['users']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['directory']['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/invite/{id}', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.invite(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['matrix']['invite']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/invite/{id}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.invite(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['invite']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['spreed']['api']
                >['matrix']['invite']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixRoomMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/room', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixRoomMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['room']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['room']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['matrix']['room']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionMatrixRoomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.room.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionMatrixRoomMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoinMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/room/join', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoinMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.room.join.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoinMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .bridge(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionBridgeToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionBridgeToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionBridgeTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge/{token}', 'PUT'] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionBridgeTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionBridgeTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .bridge(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsSpreedApiApiVersionBridgeTokenMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBridgeTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge/{token}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBridgeTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionBridgeTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .bridge(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionBridgeTokenMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
        >['process']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
    >['process']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .bridge(params2)
        .process.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcess<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
        >['process']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
      >['process']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcess<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
        >['process']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']
      >['process']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .poll(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}/draft/{pollId}',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>['draft']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .poll(params2)
        .draft(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>['draft']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
        >['drafts']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
    >['drafts']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .poll(params2)
        .drafts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionPollTokenDrafts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
        >['drafts']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
      >['drafts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionPollTokenDrafts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
        >['drafts']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
      >['drafts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .poll(params2)(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}/{pollId}', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .poll(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
                >
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}/{pollId}',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .poll(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']
                >
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
          >['export']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
      >['export']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
            >['export']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .poll(params2)(params3)
        .export(params4)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormat<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
          >['export']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
        >['export']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormat<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
          >['export']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['poll']>
        >['export']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionPresetsRoomQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/presets/room', params] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionPresetsRoomQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['presets']['room']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['presets']['room']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionPresetsRoomQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionPresetsRoomQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .presets.room.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionPresetsRoom<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['presets']['room']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionPresetsRoomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['presets']['room']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionPresetsRoomQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionPresetsRoom<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['presets']['room']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionPresetsRoomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['presets']['room']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionPresetsRoomQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionPublicshareauthMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/publicshareauth', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionPublicshareauthMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionPublicshareauthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .publicshareauth.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionPublicshareauthMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .reaction(params2)(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/reaction/{token}/{messageId}',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
  >[0],
) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .reaction(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/reaction/{token}/{messageId}',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
  >[0],
) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .reaction(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['reaction']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .recording(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .recording(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotificationMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}/notification',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotificationMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .recording(params2)
        .notification.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotificationMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetryMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}/retry',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetryMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .recording(params2)
        .retry.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetryMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChatMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}/share-chat',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChatMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .recording(params2)
        ['share-chat'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChatMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room', params, keyArgs] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionRoomQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionRoomQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionRoom<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionRoom<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsSpreedApiApiVersionRoom<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRoomMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionListedRoomQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/listed-room', params, keyArgs] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionListedRoomQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionListedRoomQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionListedRoomQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        ['listed-room'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionListedRoom<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['listed-room']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionListedRoomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionListedRoomQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionListedRoom<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['spreed']['api']
              >['listed-room']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionListedRoomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['listed-room']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionListedRoomQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['breakout-rooms']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
    >['breakout-rooms']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        ['breakout-rooms'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRooms<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['breakout-rooms']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['breakout-rooms']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRooms<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['breakout-rooms']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['breakout-rooms']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}', params, params2] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionRoomTokenQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionRoomToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionRoomToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}', 'PUT'] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/note-to-self', params] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['room']['note-to-self']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['room']['note-to-self']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room['note-to-self'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelf<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['room']['note-to-self']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['room']['note-to-self']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelf<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['room']['note-to-self']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['room']['note-to-self']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/favorite', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .favorite.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/favorite',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .favorite.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/notify', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .notify.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCallsMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/notify-calls',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCallsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCallsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        ['notify-calls'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCallsMutationOptions<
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

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescriptionMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/description',
    'PUT',
  ] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescriptionMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .description.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescriptionMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObjectMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/object', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObjectMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .object.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObjectMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['participants']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
    >['participants']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .participants.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['participants']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['participants']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['participants']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['participants']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants',
    'PUT',
  ] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .participants.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .participants.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['breakout-rooms']['participants']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
    >['breakout-rooms']['participants']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        ['breakout-rooms'].participants.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipants<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['breakout-rooms']['participants']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['breakout-rooms']['participants']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipants<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['breakout-rooms']['participants']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['breakout-rooms']['participants']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelfMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants/self',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelfMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .participants.self.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelfMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/attendees',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .attendees.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/public', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .public.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/public', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .public.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicMutationOptions<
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

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnlyMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/read-only', 'PUT'] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnlyMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnlyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        ['read-only'].put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnlyMutationOptions<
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

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenListableMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/listable', 'PUT'] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenListableMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenListableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .listable.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenListableMutationOptions<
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

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissionsMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/mention-permissions',
    'PUT',
  ] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissionsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        ['mention-permissions'].put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissionsMutationOptions<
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

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenPasswordMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/password', 'PUT'] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenPasswordMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .password.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenPasswordMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/archive', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .archive.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/archive', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .archive.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/preserve', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .preserve.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/preserve',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .preserve.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenTagsMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/tags', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenTagsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .tags.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenTagsMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/important', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .important.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/important',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .important.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/sensitive', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .sensitive.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/sensitive',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .sensitive.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants/active',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .participants.active.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants/active',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .participants.active.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveMutationOptions<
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

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsStateMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants/state',
    'PUT',
  ] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsStateMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .participants.state.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsStateMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/moderators',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .moderators.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/moderators',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .moderators.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsMutationOptions<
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

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsModeMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/permissions/{mode}',
    'PUT',
  ] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsModeMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsModeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .permissions(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsModeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/attendees/permissions',
    'PUT',
  ] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .attendees.permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsMutationOptions<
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

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAllMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/attendees/permissions/all',
    'PUT',
  ] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAllMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .attendees.permissions.all.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAllMutationOptions<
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

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobbyMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/webinar/lobby',
    'PUT',
  ] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobbyMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobbyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .webinar.lobby.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobbyMutationOptions<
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

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSipMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/webinar/sip',
    'PUT',
  ] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSipMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .webinar.sip.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSipMutationOptions<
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

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsentMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/recording-consent',
    'PUT',
  ] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsentMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        ['recording-consent'].put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsentMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitationsMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants/resend-invitations',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitationsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .participants['resend-invitations'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitationsMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpirationMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/message-expiration',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpirationMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpirationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        ['message-expiration'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpirationMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmailsMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/import-emails',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmailsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        ['import-emails'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmailsMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['capabilities']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
    >['capabilities']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .capabilities.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilities<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['capabilities']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['capabilities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilities<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['capabilities']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
      >['capabilities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeetingMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/meeting', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeetingMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeetingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .meeting.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeetingMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/mute', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .mute.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/mute', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .mute.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionSettingsUserMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/settings/user', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionSettingsUserMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionSettingsUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .settings.user.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionSettingsUserMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['signaling']['settings']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['signaling']['settings']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .signaling.settings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionSignalingSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['signaling']['settings']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['signaling']['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionSignalingSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['signaling']['settings']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['signaling']['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionSignalingTokenQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionSignalingTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionSignalingTokenQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionSignalingTokenQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .signaling(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionSignalingToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionSignalingTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionSignalingTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionSignalingToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionSignalingTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionSignalingTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionSignalingTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/signaling/{token}', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionSignalingTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionSignalingTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .signaling(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionSignalingTokenMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedTempUserAvatarMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/temp-user-avatar', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedTempUserAvatarMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedTempUserAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed['temp-user-avatar'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsSpreedTempUserAvatar<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedTempUserAvatarMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOcsV2PhpAppsSpreedTempUserAvatarMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/temp-user-avatar', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedTempUserAvatarMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedTempUserAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed['temp-user-avatar'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsSpreedTempUserAvatar<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['spreed']['temp-user-avatar']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedTempUserAvatarMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['threads']['recent']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
    >['threads']['recent']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .threads.recent.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecent<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['threads']['recent']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['threads']['recent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecent<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['threads']['recent']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['threads']['recent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['chat']['subscribed-threads']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['chat']['subscribed-threads']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat['subscribed-threads'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreads<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['chat']['subscribed-threads']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['chat']['subscribed-threads']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreads<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['chat']['subscribed-threads']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['chat']['subscribed-threads']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdQueryOptions<
  TData = Extract<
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
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
      >['threads']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .threads(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadId<
  TData = Extract<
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['threads']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadId<
  TData = Extract<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['chat']
        >['threads']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/threads/{threadId}',
    'PUT',
  ] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .threads(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotifyMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/threads/{messageId}/notify',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotifyMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .chat(params2)
        .threads(params3)
        .notify.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotifyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeQueryOptions<
  TData = Extract<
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
  options: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['proxy']['new']['user-avatar']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .proxy.new['user-avatar'](params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSize<
  TData = Extract<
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['proxy']['new']['user-avatar']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSize<
  TData = Extract<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['proxy']['new']['user-avatar']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkQueryOptions<
  TData = Extract<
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
  options: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['proxy']['new']['user-avatar']
    >['dark']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .proxy.new['user-avatar'](params2)
        .dark.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDark<
  TData = Extract<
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['proxy']['new']['user-avatar']
      >['dark']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDark<
  TData = Extract<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['proxy']['new']['user-avatar']
      >['dark']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeQueryOptions<
  TData = Extract<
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
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
      >['user-avatar']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .proxy(params2)
        ['user-avatar'](params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSize<
  TData = Extract<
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
        >['user-avatar']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSize<
  TData = Extract<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
        >['user-avatar']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkQueryOptions<
  TData = Extract<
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
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
      >['user-avatar']
    >['dark']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .proxy(params2)
        ['user-avatar'](params3)
        .dark.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDark<
  TData = Extract<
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
        >['user-avatar']
      >['dark']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDark<
  TData = Extract<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['proxy']
        >['user-avatar']
      >['dark']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/federation/invitation/{id}',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['federation']['invitation']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .federation.invitation(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['federation']['invitation']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/federation/invitation/{id}',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['federation']['invitation']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .federation.invitation(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['federation']['invitation']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionFederationInvitationQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/federation/invitation', params] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionFederationInvitationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['federation']['invitation']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['federation']['invitation']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionFederationInvitationQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionFederationInvitationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .federation.invitation.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionFederationInvitation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['federation']['invitation']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionFederationInvitationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['federation']['invitation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionFederationInvitationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionFederationInvitation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['federation']['invitation']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionFederationInvitationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['federation']['invitation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionFederationInvitationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/federation/active',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .federation.active.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/federation/active',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .federation.active.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenMessageMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}/message', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenMessageMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .bot(params2)
        .message.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenMessageMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}/reaction/{messageId}',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
    >['reaction']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .bot(params2)
        .reaction(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
    >['reaction']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}/reaction/{messageId}',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
    >['reaction']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .bot(params2)
        .reaction(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']
    >['reaction']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBotAskFeaturesMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/ask-features', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionBotAskFeaturesMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionBotAskFeaturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .bot['ask-features'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionBotAskFeaturesMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionBotAdminQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/admin', params] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionBotAdminQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']['admin']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']['admin']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']['admin']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBotAdminQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionBotAdminQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .bot.admin.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionBotAdmin<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']['admin']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBotAdminQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']['admin']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionBotAdminQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionBotAdmin<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']['admin']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBotAdminQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bot']['admin']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionBotAdminQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['certificate']['expiration']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['certificate']['expiration']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .certificate.expiration.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionCertificateExpiration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['certificate']['expiration']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['certificate']['expiration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionCertificateExpiration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['certificate']['expiration']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['certificate']['expiration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrialMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/hostedsignalingserver/requesttrial',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrialMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .hostedsignalingserver.requesttrial.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrialMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDeleteMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/hostedsignalingserver/delete',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDeleteMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .hostedsignalingserver.delete.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDeleteMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/admin/homeserver',
    params,
  ] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['admin']['homeserver']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['matrix']['admin']['homeserver']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.admin.homeserver.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserver<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['admin']['homeserver']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['admin']['homeserver']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserver<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['matrix']['admin']['homeserver']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['spreed']['api']
      >['matrix']['admin']['homeserver']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/admin/homeserver',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.admin.homeserver.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverMutationOptions<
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

export function getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/admin/homeserver/{id}',
    'PUT',
  ] as const
}

export function getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['matrix']['admin']['homeserver']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.admin.homeserver(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['matrix']['admin']['homeserver']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/admin/homeserver/{id}',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['matrix']['admin']['homeserver']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.admin.homeserver(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['matrix']['admin']['homeserver']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTestMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/admin/homeserver/{id}/test',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTestMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['matrix']['admin']['homeserver']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .matrix.admin.homeserver(params2)
        .test.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['spreed']['api']
    >['matrix']['admin']['homeserver']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTestMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionBridgeVersionQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge/version', params] as const
}

export function getOcsV2PhpAppsSpreedApiApiVersionBridgeVersionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['bridge']['version']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['version']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBridgeVersionQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionBridgeVersionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .bridge.version.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionBridgeVersion<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['bridge']['version']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBridgeVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['version']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionBridgeVersionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionBridgeVersion<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['spreed']['api']
        >['bridge']['version']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionBridgeVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['version']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionBridgeVersionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBridgeMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionBridgeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionBridgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .bridge.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['bridge']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsSpreedApiApiVersionBridgeMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']['welcome']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']['welcome']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .recording.welcome(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']['welcome']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']['welcome']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']['welcome']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']['welcome']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionSettingsSipMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/settings/sip', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionSettingsSipMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionSettingsSipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .settings.sip.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionSettingsSipMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']['welcome']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']['welcome']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .signaling.welcome(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']['welcome']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']['welcome']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']['welcome']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['signaling']['welcome']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingBackendMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/backend', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingBackendMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRecordingBackendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .recording.backend.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRecordingBackendMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUploadMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}/request-upload',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUploadMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .recording(params2)
        ['request-upload'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUploadMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStoreMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}/store',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStoreMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .recording(params2)
        .store.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['recording']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStoreMutationOptions<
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinQueryKey(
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

export function getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinQueryOptions<
  TData = Extract<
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
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']>['pin']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinQueryKey>
  >({
    queryKey: getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        .pin(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPin<
  TData = Extract<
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['pin']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPin<
  TData = Extract<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
        >['pin']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialinMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/verify-dialin',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialinMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        ['verify-dialin'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialinMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialInMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/direct-dial-in', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialInMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialInMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room['direct-dial-in'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialInMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialoutMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/verify-dialout',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialoutMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        ['verify-dialout'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialoutMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialInMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/open-dial-in',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialInMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialInMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        ['open-dial-in'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialInMutationOptions<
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

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialoutMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/rejected-dialout',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialoutMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .room(params2)
        ['rejected-dialout'].delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>['room']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialoutMutationOptions<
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

export function getPostOcsV2PhpAppsSpreedApiApiVersionSignalingBackendMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/spreed/api/{apiVersion}/signaling/backend', 'POST'] as const
}

export function getPostOcsV2PhpAppsSpreedApiApiVersionSignalingBackendMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsSpreedApiApiVersionSignalingBackendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.spreed
        .api(params)
        .signaling.backend.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['spreed']['api']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsSpreedApiApiVersionSignalingBackendMutationOptions<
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
