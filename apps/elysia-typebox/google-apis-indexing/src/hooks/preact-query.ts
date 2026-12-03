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

export function getV3Key() {
  return ['v3'] as const
}

export function getV3UrlNotificationsMetadataQueryKey(
  options?: Parameters<typeof client.v3.urlNotifications.metadata.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/urlNotifications/metadata', keyArgs] as const
}

export function getV3UrlNotificationsMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.urlNotifications.metadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.urlNotifications.metadata.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v3.urlNotifications.metadata.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v3.urlNotifications.metadata.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3UrlNotificationsMetadataQueryKey>
  >({
    queryKey: getV3UrlNotificationsMetadataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.urlNotifications.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3UrlNotificationsMetadata<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.urlNotifications.metadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.urlNotifications.metadata.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.urlNotifications.metadata.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3UrlNotificationsMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.urlNotifications.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3UrlNotificationsMetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3UrlNotificationsMetadata<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.urlNotifications.metadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.urlNotifications.metadata.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.urlNotifications.metadata.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3UrlNotificationsMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.urlNotifications.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3UrlNotificationsMetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3UrlNotificationsPublishMutationKey() {
  return ['v3', '/v3/urlNotifications:publish', 'POST'] as const
}

export function getPostV3UrlNotificationsPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['urlNotifications:publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3)['urlNotifications:publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v3)['urlNotifications:publish']['post']>[0]
      options?: Parameters<(typeof client.v3)['urlNotifications:publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3UrlNotificationsPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3['urlNotifications:publish'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3UrlNotificationsPublish<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['urlNotifications:publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v3)['urlNotifications:publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v3)['urlNotifications:publish']['post']>[0]
          options?: Parameters<(typeof client.v3)['urlNotifications:publish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3UrlNotificationsPublishMutationOptions<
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
