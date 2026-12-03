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

export function getMediaBridgeKey() {
  return ['media-bridge'] as const
}

export function getPostMediaBridge202609EventsAttentionSpanMutationKey() {
  return ['media-bridge', '/media-bridge/2026-09/events/attention-span', 'POST'] as const
}

export function getPostMediaBridge202609EventsAttentionSpanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']
      >[0]
      options?: Parameters<
        (typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaBridge202609EventsAttentionSpanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']['2026-09'].events['attention-span'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMediaBridge202609EventsAttentionSpan<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']>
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
              (typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']
          >[0]
          options?: Parameters<
            (typeof client)['media-bridge']['2026-09']['events']['attention-span']['post']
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
  const mutationDefaults = getPostMediaBridge202609EventsAttentionSpanMutationOptions<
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

export function getPostMediaBridge202609EventsMediaPlayedMutationKey() {
  return ['media-bridge', '/media-bridge/2026-09/events/media-played', 'POST'] as const
}

export function getPostMediaBridge202609EventsMediaPlayedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['media-bridge']['2026-09']['events']['media-played']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['media-bridge']['2026-09']['events']['media-played']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['media-bridge']['2026-09']['events']['media-played']['post']
      >[0]
      options?: Parameters<
        (typeof client)['media-bridge']['2026-09']['events']['media-played']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaBridge202609EventsMediaPlayedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']['2026-09'].events['media-played'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMediaBridge202609EventsMediaPlayed<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['media-bridge']['2026-09']['events']['media-played']['post']>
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
            ReturnType<(typeof client)['media-bridge']['2026-09']['events']['media-played']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['media-bridge']['2026-09']['events']['media-played']['post']
          >[0]
          options?: Parameters<
            (typeof client)['media-bridge']['2026-09']['events']['media-played']['post']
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
  const mutationDefaults = getPostMediaBridge202609EventsMediaPlayedMutationOptions<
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

export function getPostMediaBridge202609EventsMediaPlayedPercentMutationKey() {
  return ['media-bridge', '/media-bridge/2026-09/events/media-played-percent', 'POST'] as const
}

export function getPostMediaBridge202609EventsMediaPlayedPercentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
      >[0]
      options?: Parameters<
        (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaBridge202609EventsMediaPlayedPercentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']['2026-09'].events[
        'media-played-percent'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
          >[0]
          options?: Parameters<
            (typeof client)['media-bridge']['2026-09']['events']['media-played-percent']['post']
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
  const mutationDefaults = getPostMediaBridge202609EventsMediaPlayedPercentMutationOptions<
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

export function getMediaBridge202609AppIdPropertiesObjectTypeQueryKey(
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

export function getMediaBridge202609AppIdPropertiesObjectTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMediaBridge202609AppIdPropertiesObjectTypeQueryKey>
  >({
    queryKey: getMediaBridge202609AppIdPropertiesObjectTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .properties(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaBridge202609AppIdPropertiesObjectType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdPropertiesObjectTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMediaBridge202609AppIdPropertiesObjectTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMediaBridge202609AppIdPropertiesObjectType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdPropertiesObjectTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMediaBridge202609AppIdPropertiesObjectTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMediaBridge202609AppIdPropertiesObjectTypeMutationKey() {
  return ['media-bridge', '/media-bridge/2026-09/{appId}/properties/{objectType}', 'POST'] as const
}

export function getPostMediaBridge202609AppIdPropertiesObjectTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaBridge202609AppIdPropertiesObjectTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .properties(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['post']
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
  const mutationDefaults = getPostMediaBridge202609AppIdPropertiesObjectTypeMutationOptions<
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

export function getPostMediaBridge202609AppIdPropertiesObjectTypeBatchArchiveMutationKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/batch/archive',
    'POST',
  ] as const
}

export function getPostMediaBridge202609AppIdPropertiesObjectTypeBatchArchiveMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaBridge202609AppIdPropertiesObjectTypeBatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .properties(params2)
        .batch.archive.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostMediaBridge202609AppIdPropertiesObjectTypeBatchArchiveMutationOptions<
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

export function getPostMediaBridge202609AppIdPropertiesObjectTypeBatchCreateMutationKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/batch/create',
    'POST',
  ] as const
}

export function getPostMediaBridge202609AppIdPropertiesObjectTypeBatchCreateMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaBridge202609AppIdPropertiesObjectTypeBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .properties(params2)
        .batch.create.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostMediaBridge202609AppIdPropertiesObjectTypeBatchCreateMutationOptions<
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

export function getPostMediaBridge202609AppIdPropertiesObjectTypeBatchReadMutationKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/batch/read',
    'POST',
  ] as const
}

export function getPostMediaBridge202609AppIdPropertiesObjectTypeBatchReadMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaBridge202609AppIdPropertiesObjectTypeBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .properties(params2)
        .batch.read.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostMediaBridge202609AppIdPropertiesObjectTypeBatchReadMutationOptions<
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

export function getMediaBridge202609AppIdPropertiesObjectTypeGroupsQueryKey(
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

export function getMediaBridge202609AppIdPropertiesObjectTypeGroupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
        >['groups']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
    >['groups']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getMediaBridge202609AppIdPropertiesObjectTypeGroupsQueryKey>
  >({
    queryKey: getMediaBridge202609AppIdPropertiesObjectTypeGroupsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .properties(params2)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaBridge202609AppIdPropertiesObjectTypeGroups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
        >['groups']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdPropertiesObjectTypeGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
      >['groups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMediaBridge202609AppIdPropertiesObjectTypeGroupsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMediaBridge202609AppIdPropertiesObjectTypeGroups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
        >['groups']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdPropertiesObjectTypeGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']
      >['groups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMediaBridge202609AppIdPropertiesObjectTypeGroupsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMediaBridge202609AppIdPropertiesObjectTypeGroupsMutationKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/groups',
    'POST',
  ] as const
}

export function getPostMediaBridge202609AppIdPropertiesObjectTypeGroupsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaBridge202609AppIdPropertiesObjectTypeGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .properties(params2)
        .groups.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMediaBridge202609AppIdPropertiesObjectTypeGroupsMutationOptions<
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

export function getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameQueryKey(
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

export function getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameQueryKey>
  >({
    queryKey: getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .properties(params2)
        .groups(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameQueryOptions<TData, TError>(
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

export function useSuspenseMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameQueryOptions<TData, TError>(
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

export function getDeleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameMutationKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/groups/{groupName}',
    'DELETE',
  ] as const
}

export function getDeleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
  >[0],
) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .properties(params2)
        .groups(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameMutationOptions<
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

export function getPatchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameMutationKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/groups/{groupName}',
    'PATCH',
  ] as const
}

export function getPatchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
  >[0],
) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .properties(params2)
        .groups(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>['groups']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPatchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupNameMutationOptions<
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

export function getMediaBridge202609AppIdPropertiesObjectTypePropertyNameQueryKey(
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

export function getMediaBridge202609AppIdPropertiesObjectTypePropertyNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getMediaBridge202609AppIdPropertiesObjectTypePropertyNameQueryKey>
  >({
    queryKey: getMediaBridge202609AppIdPropertiesObjectTypePropertyNameQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .properties(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaBridge202609AppIdPropertiesObjectTypePropertyName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdPropertiesObjectTypePropertyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMediaBridge202609AppIdPropertiesObjectTypePropertyNameQueryOptions<TData, TError>(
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

export function useSuspenseMediaBridge202609AppIdPropertiesObjectTypePropertyName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdPropertiesObjectTypePropertyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMediaBridge202609AppIdPropertiesObjectTypePropertyNameQueryOptions<TData, TError>(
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

export function getDeleteMediaBridge202609AppIdPropertiesObjectTypePropertyNameMutationKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/{propertyName}',
    'DELETE',
  ] as const
}

export function getDeleteMediaBridge202609AppIdPropertiesObjectTypePropertyNameMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMediaBridge202609AppIdPropertiesObjectTypePropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .properties(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteMediaBridge202609AppIdPropertiesObjectTypePropertyNameMutationOptions<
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

export function getPatchMediaBridge202609AppIdPropertiesObjectTypePropertyNameMutationKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/properties/{objectType}/{propertyName}',
    'PATCH',
  ] as const
}

export function getPatchMediaBridge202609AppIdPropertiesObjectTypePropertyNameMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMediaBridge202609AppIdPropertiesObjectTypePropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .properties(params2)(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['properties']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPatchMediaBridge202609AppIdPropertiesObjectTypePropertyNameMutationOptions<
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

export function getMediaBridge202609AppIdSchemasQueryKey(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['media-bridge', '/media-bridge/2026-09/{appId}/schemas', params, keyArgs] as const
}

export function getMediaBridge202609AppIdSchemasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMediaBridge202609AppIdSchemasQueryKey>
  >({
    queryKey: getMediaBridge202609AppIdSchemasQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .schemas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaBridge202609AppIdSchemas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdSchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMediaBridge202609AppIdSchemasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMediaBridge202609AppIdSchemas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdSchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMediaBridge202609AppIdSchemasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMediaBridge202609AppIdSchemasObjectTypeQueryKey(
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

export function getMediaBridge202609AppIdSchemasObjectTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMediaBridge202609AppIdSchemasObjectTypeQueryKey>
  >({
    queryKey: getMediaBridge202609AppIdSchemasObjectTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .schemas(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaBridge202609AppIdSchemasObjectType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdSchemasObjectTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMediaBridge202609AppIdSchemasObjectTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMediaBridge202609AppIdSchemasObjectType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdSchemasObjectTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMediaBridge202609AppIdSchemasObjectTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchMediaBridge202609AppIdSchemasObjectTypeMutationKey() {
  return ['media-bridge', '/media-bridge/2026-09/{appId}/schemas/{objectType}', 'PATCH'] as const
}

export function getPatchMediaBridge202609AppIdSchemasObjectTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMediaBridge202609AppIdSchemasObjectTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .schemas(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['patch']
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
  const mutationDefaults = getPatchMediaBridge202609AppIdSchemasObjectTypeMutationOptions<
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

export function getPostMediaBridge202609AppIdSchemasObjectTypeAssociationsMutationKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/schemas/{objectType}/associations',
    'POST',
  ] as const
}

export function getPostMediaBridge202609AppIdSchemasObjectTypeAssociationsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaBridge202609AppIdSchemasObjectTypeAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .schemas(params2)
        .associations.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostMediaBridge202609AppIdSchemasObjectTypeAssociationsMutationOptions<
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

export function getDeleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationIdMutationKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/schemas/{objectType}/associations/{associationId}',
    'DELETE',
  ] as const
}

export function getDeleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['associations']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .schemas(params2)
        .associations(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['schemas']>['associations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationIdMutationOptions<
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

export function getPutMediaBridge202609AppIdSettingsMutationKey() {
  return ['media-bridge', '/media-bridge/2026-09/{appId}/settings', 'PUT'] as const
}

export function getPutMediaBridge202609AppIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['media-bridge']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMediaBridge202609AppIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMediaBridge202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['put']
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
  const mutationDefaults = getPutMediaBridge202609AppIdSettingsMutationOptions<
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

export function getMediaBridge202609AppIdSettingsEventVisibilityQueryKey(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
) {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/settings/event-visibility',
    params,
  ] as const
}

export function getMediaBridge202609AppIdSettingsEventVisibilityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['media-bridge']['2026-09']
        >['settings']['event-visibility']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['event-visibility']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getMediaBridge202609AppIdSettingsEventVisibilityQueryKey>
  >({
    queryKey: getMediaBridge202609AppIdSettingsEventVisibilityQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .settings['event-visibility'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaBridge202609AppIdSettingsEventVisibility<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['media-bridge']['2026-09']
        >['settings']['event-visibility']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdSettingsEventVisibilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['event-visibility']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMediaBridge202609AppIdSettingsEventVisibilityQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMediaBridge202609AppIdSettingsEventVisibility<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['media-bridge']['2026-09']
        >['settings']['event-visibility']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdSettingsEventVisibilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['event-visibility']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMediaBridge202609AppIdSettingsEventVisibilityQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchMediaBridge202609AppIdSettingsEventVisibilityMutationKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/settings/event-visibility',
    'PATCH',
  ] as const
}

export function getPatchMediaBridge202609AppIdSettingsEventVisibilityMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['media-bridge']['2026-09']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMediaBridge202609AppIdSettingsEventVisibilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .settings['event-visibility'].patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMediaBridge202609AppIdSettingsEventVisibilityMutationOptions<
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

export function getPostMediaBridge202609AppIdSettingsObjectDefinitionsMutationKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/settings/object-definitions',
    'POST',
  ] as const
}

export function getPostMediaBridge202609AppIdSettingsObjectDefinitionsMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['media-bridge']['2026-09']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaBridge202609AppIdSettingsObjectDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .settings['object-definitions'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMediaBridge202609AppIdSettingsObjectDefinitionsMutationOptions<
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

export function getMediaBridge202609AppIdSettingsObjectDefinitionsMediaTypeQueryKey(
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

export function getMediaBridge202609AppIdSettingsObjectDefinitionsMediaTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['object-definitions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['object-definitions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['object-definitions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMediaBridge202609AppIdSettingsObjectDefinitionsMediaTypeQueryKey>
  >({
    queryKey: getMediaBridge202609AppIdSettingsObjectDefinitionsMediaTypeQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .settings['object-definitions'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaBridge202609AppIdSettingsObjectDefinitionsMediaType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['object-definitions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdSettingsObjectDefinitionsMediaTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['object-definitions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMediaBridge202609AppIdSettingsObjectDefinitionsMediaTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMediaBridge202609AppIdSettingsObjectDefinitionsMediaType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['object-definitions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdSettingsObjectDefinitionsMediaTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['object-definitions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMediaBridge202609AppIdSettingsObjectDefinitionsMediaTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMediaBridge202609AppIdSettingsOembedDomainsQueryKey(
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

export function getMediaBridge202609AppIdSettingsOembedDomainsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getMediaBridge202609AppIdSettingsOembedDomainsQueryKey>
  >({
    queryKey: getMediaBridge202609AppIdSettingsOembedDomainsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .settings['oembed-domains'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaBridge202609AppIdSettingsOembedDomains<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdSettingsOembedDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMediaBridge202609AppIdSettingsOembedDomainsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMediaBridge202609AppIdSettingsOembedDomains<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdSettingsOembedDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMediaBridge202609AppIdSettingsOembedDomainsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMediaBridge202609AppIdSettingsOembedDomainsMutationKey() {
  return ['media-bridge', '/media-bridge/2026-09/{appId}/settings/oembed-domains', 'POST'] as const
}

export function getPostMediaBridge202609AppIdSettingsOembedDomainsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['media-bridge']['2026-09']>[0]) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaBridge202609AppIdSettingsOembedDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .settings['oembed-domains'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMediaBridge202609AppIdSettingsOembedDomainsMutationOptions<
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

export function getDeleteMediaBridge202609AppIdSettingsOembedDomainsMutationKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/settings/oembed-domains',
    'DELETE',
  ] as const
}

export function getDeleteMediaBridge202609AppIdSettingsOembedDomainsMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['media-bridge']['2026-09']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMediaBridge202609AppIdSettingsOembedDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .settings['oembed-domains'].delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMediaBridge202609AppIdSettingsOembedDomainsMutationOptions<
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

export function getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdQueryKey(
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

export function getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdQueryKey>
  >({
    queryKey: getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .settings['oembed-domains'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdMutationKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/settings/oembed-domains/{oEmbedDomainId}',
    'PATCH',
  ] as const
}

export function getPatchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .settings['oembed-domains'](params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['oembed-domains']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPatchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainIdMutationOptions<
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

export function getPostMediaBridge202609AppIdSettingsRegisterMutationKey() {
  return ['media-bridge', '/media-bridge/2026-09/{appId}/settings/register', 'POST'] as const
}

export function getPostMediaBridge202609AppIdSettingsRegisterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['media-bridge']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaBridge202609AppIdSettingsRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .settings.register.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['media-bridge']['2026-09']>['settings']['register']['post']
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
  const mutationDefaults = getPostMediaBridge202609AppIdSettingsRegisterMutationOptions<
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

export function getPostMediaBridge202609AppIdSettingsVideoAssociationDefinitionMutationKey() {
  return [
    'media-bridge',
    '/media-bridge/2026-09/{appId}/settings/video-association-definition',
    'POST',
  ] as const
}

export function getPostMediaBridge202609AppIdSettingsVideoAssociationDefinitionMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['media-bridge']['2026-09']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaBridge202609AppIdSettingsVideoAssociationDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-bridge']
        ['2026-09'](params)
        .settings['video-association-definition'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-bridge']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostMediaBridge202609AppIdSettingsVideoAssociationDefinitionMutationOptions<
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
