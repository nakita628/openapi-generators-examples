import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMediaBridgeKey() {
  return ['media-bridge'] as const
}

export function getPostMediaBridge202609EventsAttentionSpanKey() {
  return ['media-bridge', '/media-bridge/2026-09/events/attention-span', 'POST'] as const
}

export function usePostMediaBridge202609EventsAttentionSpan<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']
      >[0]
      options?: Parameters<
        (typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaBridge202609EventsAttentionSpanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']
        >[0]
        options?: Parameters<
          (typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']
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
              (typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']
            >[0]
            options?: Parameters<
              (typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']['2026-09'].events[
          'attention-span'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMediaBridge202609EventsMediaPlayedKey() {
  return ['media-bridge', '/media-bridge/2026-09/events/media-played', 'POST'] as const
}

export function usePostMediaBridge202609EventsMediaPlayed<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['media-bridge']['2026-09']['events']['media-played']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['media-bridge']['2026-09']['events']['media-played']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['media-bridge']['2026-09']['events']['media-played']['post']
      >[0]
      options?: Parameters<
        (typeof client)['media-bridge']['2026-09']['events']['media-played']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaBridge202609EventsMediaPlayedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['media-bridge']['2026-09']['events']['media-played']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['media-bridge']['2026-09']['events']['media-played']['post']
        >[0]
        options?: Parameters<
          (typeof client)['media-bridge']['2026-09']['events']['media-played']['post']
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
              (typeof client)['media-bridge']['2026-09']['events']['media-played']['post']
            >[0]
            options?: Parameters<
              (typeof client)['media-bridge']['2026-09']['events']['media-played']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']['2026-09'].events['media-played'].post(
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

export function getPostMediaBridge202609EventsMediaPlayedPercentKey() {
  return ['media-bridge', '/media-bridge/2026-09/events/media-played-percent', 'POST'] as const
}

export function usePostMediaBridge202609EventsMediaPlayedPercent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
      >[0]
      options?: Parameters<
        (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaBridge202609EventsMediaPlayedPercentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
        >[0]
        options?: Parameters<
          (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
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
              (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
            >[0]
            options?: Parameters<
              (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']['2026-09'].events[
          'media-played-percent'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMediaBridge202609AppIdPropertiesObjectTypeKey(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetMediaBridge202609AppIdPropertiesObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdPropertiesObjectTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaBridge202609AppIdPropertiesObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdPropertiesObjectTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMediaBridge202609AppIdPropertiesObjectTypeKey() {
  return ['media-bridge', '/media-bridge/2026-09/{appId}/properties/{objectType}', 'POST'] as const
}

export function usePostMediaBridge202609AppIdPropertiesObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaBridge202609AppIdPropertiesObjectTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['post']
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
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMediaBridge202609AppIdPropertiesObjectTypeBatchArchiveKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/batch/archive',
    'POST',
  ] as const
}

export function usePostMediaBridge202609AppIdPropertiesObjectTypeBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
        >['batch']['archive']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['batch']['archive']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['batch']['archive']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['batch']['archive']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaBridge202609AppIdPropertiesObjectTypeBatchArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['batch']['archive']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['batch']['archive']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['batch']['archive']['post']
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
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['batch']['archive']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['batch']['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)
          .batch.archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMediaBridge202609AppIdPropertiesObjectTypeBatchCreateKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/batch/create',
    'POST',
  ] as const
}

export function usePostMediaBridge202609AppIdPropertiesObjectTypeBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
        >['batch']['create']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['batch']['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['batch']['create']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['batch']['create']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaBridge202609AppIdPropertiesObjectTypeBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['batch']['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['batch']['create']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['batch']['create']['post']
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
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['batch']['create']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['batch']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)
          .batch.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMediaBridge202609AppIdPropertiesObjectTypeBatchReadKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/batch/read',
    'POST',
  ] as const
}

export function usePostMediaBridge202609AppIdPropertiesObjectTypeBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
        >['batch']['read']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['batch']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['batch']['read']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['batch']['read']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaBridge202609AppIdPropertiesObjectTypeBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['batch']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['batch']['read']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['batch']['read']['post']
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
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['batch']['read']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)
          .batch.read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMediaBridge202609AppIdPropertiesObjectTypeGroupsKey(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
) {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/groups',
    params,
    params2,
  ] as const
}

export function useGetMediaBridge202609AppIdPropertiesObjectTypeGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
        >['groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['groups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
      >['groups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdPropertiesObjectTypeGroupsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['groups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)
          .groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaBridge202609AppIdPropertiesObjectTypeGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
        >['groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['groups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
      >['groups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdPropertiesObjectTypeGroupsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['groups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)
          .groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMediaBridge202609AppIdPropertiesObjectTypeGroupsKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/groups',
    'POST',
  ] as const
}

export function usePostMediaBridge202609AppIdPropertiesObjectTypeGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
        >['groups']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['groups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['groups']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['groups']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaBridge202609AppIdPropertiesObjectTypeGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['groups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['groups']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
          >['groups']['post']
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
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['groups']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['groups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)
          .groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameKey(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
  >[0],
) {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/groups/{groupName}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['groups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameKey(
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
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['groups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)
          .groups(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['groups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameKey(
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
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['groups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)
          .groups(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/groups/{groupName}',
    'DELETE',
  ] as const
}

export function useDeleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['groups']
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
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['groups']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['groups']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['groups']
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
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['groups']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['groups']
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
                  ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
                >['groups']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
                >['groups']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)
          .groups(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/groups/{groupName}',
    'PATCH',
  ] as const
}

export function usePatchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['groups']
            >['patch']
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
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['groups']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['groups']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['groups']
            >['patch']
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
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['groups']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
            >['groups']
          >['patch']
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
                  ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
                >['groups']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
                >['groups']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)
          .groups(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMediaBridge202609AppIdPropertiesObjectTypePropertyNameKey(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/{propertyName}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetMediaBridge202609AppIdPropertiesObjectTypePropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdPropertiesObjectTypePropertyNameKey(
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
              ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaBridge202609AppIdPropertiesObjectTypePropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdPropertiesObjectTypePropertyNameKey(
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
              ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMediaBridge202609AppIdPropertiesObjectTypePropertyNameKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/{propertyName}',
    'DELETE',
  ] as const
}

export function useDeleteMediaBridge202609AppIdPropertiesObjectTypePropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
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
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMediaBridge202609AppIdPropertiesObjectTypePropertyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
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
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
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
                ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMediaBridge202609AppIdPropertiesObjectTypePropertyNameKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/{propertyName}',
    'PATCH',
  ] as const
}

export function usePatchMediaBridge202609AppIdPropertiesObjectTypePropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMediaBridge202609AppIdPropertiesObjectTypePropertyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
          >['patch']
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
                ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .properties(params2)(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMediaBridge202609AppIdSchemasKey(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['media-bridge', '/media-bridge/2026-09/{appId}/schemas', params, keyArgs] as const
}

export function useGetMediaBridge202609AppIdSchemas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdSchemasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaBridge202609AppIdSchemas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdSchemasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMediaBridge202609AppIdSchemasObjectTypeKey(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>[0],
) {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/schemas/{objectType}',
    params,
    params2,
  ] as const
}

export function useGetMediaBridge202609AppIdSchemasObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdSchemasObjectTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .schemas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaBridge202609AppIdSchemasObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdSchemasObjectTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .schemas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMediaBridge202609AppIdSchemasObjectTypeKey() {
  return ['media-bridge', '/media-bridge/2026-09/{appId}/schemas/{objectType}', 'PATCH'] as const
}

export function usePatchMediaBridge202609AppIdSchemasObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMediaBridge202609AppIdSchemasObjectTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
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
              ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .schemas(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMediaBridge202609AppIdSchemasObjectTypeAssociationsKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/schemas/{objectType}/associations',
    'POST',
  ] as const
}

export function usePostMediaBridge202609AppIdSchemasObjectTypeAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
        >['associations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
            >['associations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
          >['associations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
          >['associations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaBridge202609AppIdSchemasObjectTypeAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
            >['associations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
          >['associations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
          >['associations']['post']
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
                ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
              >['associations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
              >['associations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .schemas(params2)
          .associations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationIdKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/schemas/{objectType}/associations/{associationId}',
    'DELETE',
  ] as const
}

export function useDeleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
          >['associations']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['associations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
              >['associations']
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
              ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
            >['associations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
            >['associations']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
              >['associations']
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
              ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
            >['associations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
            >['associations']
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
                  ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
                >['associations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']
                >['associations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .schemas(params2)
          .associations(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMediaBridge202609AppIdSettingsKey() {
  return ['media-bridge', '/media-bridge/2026-09/{appId}/settings', 'PUT'] as const
}

export function usePutMediaBridge202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMediaBridge202609AppIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']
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
              ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMediaBridge202609AppIdSettingsEventVisibilityKey(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
) {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/settings/event-visibility',
    params,
  ] as const
}

export function useGetMediaBridge202609AppIdSettingsEventVisibility<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['media-bridge']['2026-09']
        >['settings']['event-visibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['event-visibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['event-visibility']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdSettingsEventVisibilityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['event-visibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings['event-visibility'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaBridge202609AppIdSettingsEventVisibility<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['media-bridge']['2026-09']
        >['settings']['event-visibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['event-visibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['event-visibility']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdSettingsEventVisibilityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['event-visibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings['event-visibility'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMediaBridge202609AppIdSettingsEventVisibilityKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/settings/event-visibility',
    'PATCH',
  ] as const
}

export function usePatchMediaBridge202609AppIdSettingsEventVisibility<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['media-bridge']['2026-09']
        >['settings']['event-visibility']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['event-visibility']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['event-visibility']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['event-visibility']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMediaBridge202609AppIdSettingsEventVisibilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['event-visibility']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['event-visibility']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['event-visibility']['patch']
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
                (typeof client)['media-bridge']['2026-09']
              >['settings']['event-visibility']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['media-bridge']['2026-09']
              >['settings']['event-visibility']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings['event-visibility'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMediaBridge202609AppIdSettingsObjectDefinitionsKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/settings/object-definitions',
    'POST',
  ] as const
}

export function usePostMediaBridge202609AppIdSettingsObjectDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['media-bridge']['2026-09']
        >['settings']['object-definitions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['object-definitions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['object-definitions']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['object-definitions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaBridge202609AppIdSettingsObjectDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['object-definitions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['object-definitions']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['object-definitions']['post']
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
                (typeof client)['media-bridge']['2026-09']
              >['settings']['object-definitions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['media-bridge']['2026-09']
              >['settings']['object-definitions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings['object-definitions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMediaBridge202609AppIdSettingsObjectDefinitionsMediaTypeKey(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['object-definitions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['object-definitions']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/settings/object-definitions/{mediaType}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetMediaBridge202609AppIdSettingsObjectDefinitionsMediaType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['object-definitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['object-definitions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client)['media-bridge']['2026-09']
              >['settings']['object-definitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['object-definitions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdSettingsObjectDefinitionsMediaTypeKey(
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
                (typeof client)['media-bridge']['2026-09']
              >['settings']['object-definitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings['object-definitions'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaBridge202609AppIdSettingsObjectDefinitionsMediaType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['object-definitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['object-definitions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client)['media-bridge']['2026-09']
              >['settings']['object-definitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['object-definitions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdSettingsObjectDefinitionsMediaTypeKey(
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
                (typeof client)['media-bridge']['2026-09']
              >['settings']['object-definitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings['object-definitions'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMediaBridge202609AppIdSettingsOembedDomainsKey(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/settings/oembed-domains',
    params,
    keyArgs,
  ] as const
}

export function useGetMediaBridge202609AppIdSettingsOembedDomains<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['oembed-domains']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdSettingsOembedDomainsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['oembed-domains']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings['oembed-domains'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaBridge202609AppIdSettingsOembedDomains<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['oembed-domains']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdSettingsOembedDomainsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['oembed-domains']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings['oembed-domains'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMediaBridge202609AppIdSettingsOembedDomainsKey() {
  return ['media-bridge', '/media-bridge/2026-09/{appId}/settings/oembed-domains', 'POST'] as const
}

export function usePostMediaBridge202609AppIdSettingsOembedDomains<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['oembed-domains']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['oembed-domains']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['oembed-domains']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaBridge202609AppIdSettingsOembedDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['oembed-domains']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['oembed-domains']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['oembed-domains']['post']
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
                (typeof client)['media-bridge']['2026-09']
              >['settings']['oembed-domains']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['media-bridge']['2026-09']
              >['settings']['oembed-domains']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings['oembed-domains'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMediaBridge202609AppIdSettingsOembedDomainsKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/settings/oembed-domains',
    'DELETE',
  ] as const
}

export function useDeleteMediaBridge202609AppIdSettingsOembedDomains<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['media-bridge']['2026-09']
        >['settings']['oembed-domains']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['oembed-domains']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['oembed-domains']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['oembed-domains']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMediaBridge202609AppIdSettingsOembedDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['oembed-domains']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['oembed-domains']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['oembed-domains']['delete']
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
                (typeof client)['media-bridge']['2026-09']
              >['settings']['oembed-domains']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['media-bridge']['2026-09']
              >['settings']['oembed-domains']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings['oembed-domains'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdKey(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
  >[0],
) {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/settings/oembed-domains/{oEmbedDomainId}',
    params,
    params2,
  ] as const
}

export function useGetMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings['oembed-domains'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings['oembed-domains'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/settings/oembed-domains/{oEmbedDomainId}',
    'PATCH',
  ] as const
}

export function usePatchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
          >['patch']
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
                ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings['oembed-domains'](params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMediaBridge202609AppIdSettingsRegisterKey() {
  return ['media-bridge', '/media-bridge/2026-09/{appId}/settings/register', 'POST'] as const
}

export function usePostMediaBridge202609AppIdSettingsRegister<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaBridge202609AppIdSettingsRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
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
              ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMediaBridge202609AppIdSettingsVideoAssociationDefinitionKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/settings/video-association-definition',
    'POST',
  ] as const
}

export function usePostMediaBridge202609AppIdSettingsVideoAssociationDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['media-bridge']['2026-09']
        >['settings']['video-association-definition']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['video-association-definition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['video-association-definition']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['video-association-definition']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaBridge202609AppIdSettingsVideoAssociationDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']
            >['settings']['video-association-definition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['video-association-definition']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['media-bridge']['2026-09']
          >['settings']['video-association-definition']['post']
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
                (typeof client)['media-bridge']['2026-09']
              >['settings']['video-association-definition']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['media-bridge']['2026-09']
              >['settings']['video-association-definition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-bridge']
          ['2026-09'](params)
          .settings['video-association-definition'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
