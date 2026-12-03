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

export function getAbsoluteRedirectKey() {
  return ['absolute-redirect'] as const
}

export function getAnythingKey() {
  return ['anything'] as const
}

export function getBase64Key() {
  return ['base64'] as const
}

export function getBasicAuthKey() {
  return ['basic-auth'] as const
}

export function getBearerKey() {
  return ['bearer'] as const
}

export function getBrotliKey() {
  return ['brotli'] as const
}

export function getBytesKey() {
  return ['bytes'] as const
}

export function getCacheKey() {
  return ['cache'] as const
}

export function getCookiesKey() {
  return ['cookies'] as const
}

export function getDeflateKey() {
  return ['deflate'] as const
}

export function getDelayKey() {
  return ['delay'] as const
}

export function getDeleteKey() {
  return ['delete'] as const
}

export function getDenyKey() {
  return ['deny'] as const
}

export function getDigestAuthKey() {
  return ['digest-auth'] as const
}

export function getDripKey() {
  return ['drip'] as const
}

export function getEncodingKey() {
  return ['encoding'] as const
}

export function getEtagKey() {
  return ['etag'] as const
}

export function getGetKey() {
  return ['get'] as const
}

export function getGzipKey() {
  return ['gzip'] as const
}

export function getHeadersKey() {
  return ['headers'] as const
}

export function getHiddenBasicAuthKey() {
  return ['hidden-basic-auth'] as const
}

export function getHtmlKey() {
  return ['html'] as const
}

export function getImageKey() {
  return ['image'] as const
}

export function getIpKey() {
  return ['ip'] as const
}

export function getJsonKey() {
  return ['json'] as const
}

export function getLinksKey() {
  return ['links'] as const
}

export function getPatchKey() {
  return ['patch'] as const
}

export function getPostKey() {
  return ['post'] as const
}

export function getPutKey() {
  return ['put'] as const
}

export function getRangeKey() {
  return ['range'] as const
}

export function getRedirectKey() {
  return ['redirect'] as const
}

export function getRedirectToKey() {
  return ['redirect-to'] as const
}

export function getRelativeRedirectKey() {
  return ['relative-redirect'] as const
}

export function getResponseHeadersKey() {
  return ['response-headers'] as const
}

export function getRobotsTxtKey() {
  return ['robots.txt'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getStreamKey() {
  return ['stream'] as const
}

export function getStreamBytesKey() {
  return ['stream-bytes'] as const
}

export function getUserAgentKey() {
  return ['user-agent'] as const
}

export function getUuidKey() {
  return ['uuid'] as const
}

export function getXmlKey() {
  return ['xml'] as const
}

export function getAbsoluteRedirectNQueryKey(
  params: Parameters<(typeof client)['absolute-redirect']>[0],
) {
  return ['absolute-redirect', '/absolute-redirect/{n}', params] as const
}

export function getAbsoluteRedirectNQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['absolute-redirect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['absolute-redirect']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['absolute-redirect']>[0],
  options?: Parameters<ReturnType<(typeof client)['absolute-redirect']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['absolute-redirect']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAbsoluteRedirectNQueryKey>
  >({
    queryKey: getAbsoluteRedirectNQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['absolute-redirect'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAbsoluteRedirectN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['absolute-redirect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['absolute-redirect']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['absolute-redirect']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['absolute-redirect']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAbsoluteRedirectNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['absolute-redirect']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAbsoluteRedirectNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAbsoluteRedirectN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['absolute-redirect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['absolute-redirect']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['absolute-redirect']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['absolute-redirect']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAbsoluteRedirectNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['absolute-redirect']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAbsoluteRedirectNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnythingQueryKey() {
  return ['anything', '/anything'] as const
}

export function getAnythingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingQueryKey>
  >({
    queryKey: getAnythingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnything<
  TData = Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnything<
  TData = Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAnythingMutationKey() {
  return ['anything', '/anything', 'PUT'] as const
}

export function getPutAnythingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.put>[0]
      options?: Parameters<typeof client.anything.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnythingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAnything<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.anything.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.anything.put>[0]
          options?: Parameters<typeof client.anything.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAnythingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAnythingMutationKey() {
  return ['anything', '/anything', 'POST'] as const
}

export function getPostAnythingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.post>[0]
      options?: Parameters<typeof client.anything.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnything<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.anything.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.anything.post>[0]
          options?: Parameters<typeof client.anything.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAnythingMutationKey() {
  return ['anything', '/anything', 'DELETE'] as const
}

export function getDeleteAnythingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.delete>[0]
      options?: Parameters<typeof client.anything.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnythingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnything<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.anything.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.anything.delete>[0]
          options?: Parameters<typeof client.anything.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAnythingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAnythingMutationKey() {
  return ['anything', '/anything', 'PATCH'] as const
}

export function getPatchAnythingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.patch>[0]
      options?: Parameters<typeof client.anything.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAnythingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAnything<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.anything.patch>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.anything.patch>[0]
          options?: Parameters<typeof client.anything.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAnythingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnythingAnythingQueryKey(params: Parameters<typeof client.anything>[0]) {
  return ['anything', '/anything/{anything}', params] as const
}

export function getAnythingAnythingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.anything>[0],
  options?: Parameters<ReturnType<typeof client.anything>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingAnythingQueryKey>
  >({
    queryKey: getAnythingAnythingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anything(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnythingAnything<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.anything>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingAnythingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anything>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingAnythingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingAnything<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.anything>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingAnythingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anything>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingAnythingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAnythingAnythingMutationKey() {
  return ['anything', '/anything/{anything}', 'PUT'] as const
}

export function getPutAnythingAnythingMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.anything>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anything>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.anything>['put']>[0]
      options?: Parameters<ReturnType<typeof client.anything>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnythingAnythingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAnythingAnything<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.anything>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.anything>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.anything>['put']>[0]
          options?: Parameters<ReturnType<typeof client.anything>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAnythingAnythingMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAnythingAnythingMutationKey() {
  return ['anything', '/anything/{anything}', 'POST'] as const
}

export function getPostAnythingAnythingMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.anything>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anything>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.anything>['post']>[0]
      options?: Parameters<ReturnType<typeof client.anything>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingAnythingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingAnything<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.anything>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.anything>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.anything>['post']>[0]
          options?: Parameters<ReturnType<typeof client.anything>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingAnythingMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAnythingAnythingMutationKey() {
  return ['anything', '/anything/{anything}', 'DELETE'] as const
}

export function getDeleteAnythingAnythingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anything>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.anything>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anything>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.anything>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.anything>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnythingAnythingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnythingAnything<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anything>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.anything>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.anything>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.anything>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.anything>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAnythingAnythingMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAnythingAnythingMutationKey() {
  return ['anything', '/anything/{anything}', 'PATCH'] as const
}

export function getPatchAnythingAnythingMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.anything>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anything>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.anything>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.anything>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAnythingAnythingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAnythingAnything<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.anything>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.anything>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.anything>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.anything>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAnythingAnythingMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBase64ValueQueryKey(params: Parameters<typeof client.base64>[0]) {
  return ['base64', '/base64/{value}', params] as const
}

export function getBase64ValueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.base64>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.base64>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.base64>[0],
  options?: Parameters<ReturnType<typeof client.base64>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.base64>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBase64ValueQueryKey>
  >({
    queryKey: getBase64ValueQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .base64(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBase64Value<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.base64>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.base64>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.base64>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.base64>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBase64ValueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.base64>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBase64ValueQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBase64Value<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.base64>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.base64>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.base64>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.base64>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBase64ValueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.base64>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBase64ValueQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBasicAuthUserPasswdQueryKey(
  params: Parameters<(typeof client)['basic-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['basic-auth']>>[0],
) {
  return ['basic-auth', '/basic-auth/{user}/{passwd}', params, params2] as const
}

export function getBasicAuthUserPasswdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['basic-auth']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['basic-auth']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['basic-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['basic-auth']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['basic-auth']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['basic-auth']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBasicAuthUserPasswdQueryKey>
  >({
    queryKey: getBasicAuthUserPasswdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['basic-auth'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBasicAuthUserPasswd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['basic-auth']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['basic-auth']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['basic-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['basic-auth']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['basic-auth']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBasicAuthUserPasswdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['basic-auth']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBasicAuthUserPasswdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBasicAuthUserPasswd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['basic-auth']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['basic-auth']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['basic-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['basic-auth']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['basic-auth']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBasicAuthUserPasswdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['basic-auth']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBasicAuthUserPasswdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBearerQueryKey() {
  return ['bearer', '/bearer'] as const
}

export function getBearerQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bearer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bearer.get>>['error'], null>,
>(options?: Parameters<typeof client.bearer.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bearer.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBearerQueryKey>
  >({
    queryKey: getBearerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bearer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBearer<
  TData = Extract<Awaited<ReturnType<typeof client.bearer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bearer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bearer.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBearerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bearer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBearerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBearer<
  TData = Extract<Awaited<ReturnType<typeof client.bearer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bearer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bearer.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBearerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bearer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBearerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBrotliQueryKey() {
  return ['brotli', '/brotli'] as const
}

export function getBrotliQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.brotli.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.brotli.get>>['error'], null>,
>(options?: Parameters<typeof client.brotli.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.brotli.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBrotliQueryKey>
  >({
    queryKey: getBrotliQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.brotli.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBrotli<
  TData = Extract<Awaited<ReturnType<typeof client.brotli.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.brotli.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.brotli.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBrotliQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.brotli.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBrotliQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBrotli<
  TData = Extract<Awaited<ReturnType<typeof client.brotli.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.brotli.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.brotli.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBrotliQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.brotli.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBrotliQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBytesNQueryKey(params: Parameters<typeof client.bytes>[0]) {
  return ['bytes', '/bytes/{n}', params] as const
}

export function getBytesNQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bytes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bytes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bytes>[0],
  options?: Parameters<ReturnType<typeof client.bytes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.bytes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBytesNQueryKey>
  >({
    queryKey: getBytesNQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bytes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBytesN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bytes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bytes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bytes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bytes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBytesNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bytes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBytesNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBytesN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bytes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bytes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bytes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bytes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBytesNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bytes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBytesNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCacheQueryKey() {
  return ['cache', '/cache'] as const
}

export function getCacheQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cache.get>>['error'], null>,
>(options?: Parameters<typeof client.cache.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cache.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCacheQueryKey>
  >({
    queryKey: getCacheQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cache.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCache<
  TData = Extract<Awaited<ReturnType<typeof client.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cache.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cache.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCacheQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cache.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCacheQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCache<
  TData = Extract<Awaited<ReturnType<typeof client.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cache.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cache.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCacheQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cache.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCacheQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCacheValueQueryKey(params: Parameters<typeof client.cache>[0]) {
  return ['cache', '/cache/{value}', params] as const
}

export function getCacheValueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cache>[0],
  options?: Parameters<ReturnType<typeof client.cache>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCacheValueQueryKey>
  >({
    queryKey: getCacheValueQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cache(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCacheValue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cache>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCacheValueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cache>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCacheValueQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCacheValue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cache>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCacheValueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cache>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCacheValueQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCookiesQueryKey() {
  return ['cookies', '/cookies'] as const
}

export function getCookiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.get>>['error'], null>,
>(options?: Parameters<typeof client.cookies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCookiesQueryKey>
  >({
    queryKey: getCookiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cookies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCookies<
  TData = Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cookies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCookiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCookies<
  TData = Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cookies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCookiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCookiesDeleteQueryKey(
  options?: Parameters<typeof client.cookies.delete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cookies', '/cookies/delete', keyArgs] as const
}

export function getCookiesDeleteQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cookies.delete.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.delete.get>>['error'], null>,
>(options?: Parameters<typeof client.cookies.delete.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cookies.delete.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCookiesDeleteQueryKey>
  >({
    queryKey: getCookiesDeleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cookies.delete.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCookiesDelete<
  TData = Extract<Awaited<ReturnType<typeof client.cookies.delete.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.delete.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cookies.delete.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesDeleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cookies.delete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCookiesDeleteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCookiesDelete<
  TData = Extract<Awaited<ReturnType<typeof client.cookies.delete.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.delete.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cookies.delete.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesDeleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cookies.delete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCookiesDeleteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCookiesSetQueryKey(options?: Parameters<typeof client.cookies.set.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cookies', '/cookies/set', keyArgs] as const
}

export function getCookiesSetQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cookies.set.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.set.get>>['error'], null>,
>(options?: Parameters<typeof client.cookies.set.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cookies.set.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCookiesSetQueryKey>
  >({
    queryKey: getCookiesSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cookies.set.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCookiesSet<
  TData = Extract<Awaited<ReturnType<typeof client.cookies.set.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.set.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cookies.set.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cookies.set.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCookiesSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCookiesSet<
  TData = Extract<Awaited<ReturnType<typeof client.cookies.set.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.set.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cookies.set.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cookies.set.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCookiesSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCookiesSetNameValueQueryKey(
  params: Parameters<typeof client.cookies.set>[0],
  params2: Parameters<ReturnType<typeof client.cookies.set>>[0],
) {
  return ['cookies', '/cookies/set/{name}/{value}', params, params2] as const
}

export function getCookiesSetNameValueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cookies.set>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cookies.set>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cookies.set>[0],
  params2: Parameters<ReturnType<typeof client.cookies.set>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.cookies.set>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cookies.set>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCookiesSetNameValueQueryKey>
  >({
    queryKey: getCookiesSetNameValueQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cookies
        .set(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCookiesSetNameValue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cookies.set>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cookies.set>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cookies.set>[0],
  params2: Parameters<ReturnType<typeof client.cookies.set>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cookies.set>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesSetNameValueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.cookies.set>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCookiesSetNameValueQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCookiesSetNameValue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cookies.set>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cookies.set>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cookies.set>[0],
  params2: Parameters<ReturnType<typeof client.cookies.set>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cookies.set>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesSetNameValueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.cookies.set>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCookiesSetNameValueQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeflateQueryKey() {
  return ['deflate', '/deflate'] as const
}

export function getDeflateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.deflate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deflate.get>>['error'], null>,
>(options?: Parameters<typeof client.deflate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.deflate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeflateQueryKey>
  >({
    queryKey: getDeflateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deflate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDeflate<
  TData = Extract<Awaited<ReturnType<typeof client.deflate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deflate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.deflate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDeflateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deflate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDeflateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeflate<
  TData = Extract<Awaited<ReturnType<typeof client.deflate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deflate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.deflate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDeflateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deflate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDeflateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDelayDelayQueryKey(params: Parameters<typeof client.delay>[0]) {
  return ['delay', '/delay/{delay}', params] as const
}

export function getDelayDelayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.delay>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.delay>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.delay>[0],
  options?: Parameters<ReturnType<typeof client.delay>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.delay>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDelayDelayQueryKey>
  >({
    queryKey: getDelayDelayQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .delay(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDelayDelay<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.delay>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.delay>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.delay>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.delay>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDelayDelayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.delay>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDelayDelayQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDelayDelay<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.delay>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.delay>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.delay>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.delay>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDelayDelayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.delay>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDelayDelayQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDelayDelayMutationKey() {
  return ['delay', '/delay/{delay}', 'PUT'] as const
}

export function getPutDelayDelayMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.delay>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.delay>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.delay>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.delay>['put']>[0]
      options?: Parameters<ReturnType<typeof client.delay>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDelayDelayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delay(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDelayDelay<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.delay>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.delay>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.delay>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.delay>['put']>[0]
          options?: Parameters<ReturnType<typeof client.delay>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDelayDelayMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDelayDelayMutationKey() {
  return ['delay', '/delay/{delay}', 'POST'] as const
}

export function getPostDelayDelayMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.delay>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.delay>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.delay>['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.delay>['post']>[0]
      options?: Parameters<ReturnType<typeof client.delay>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDelayDelayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delay(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDelayDelay<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.delay>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.delay>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.delay>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.delay>['post']>[0]
          options?: Parameters<ReturnType<typeof client.delay>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDelayDelayMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDelayDelayMutationKey() {
  return ['delay', '/delay/{delay}', 'DELETE'] as const
}

export function getDeleteDelayDelayMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.delay>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.delay>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.delay>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.delay>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.delay>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDelayDelayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delay(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDelayDelay<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.delay>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.delay>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.delay>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.delay>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.delay>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDelayDelayMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDelayDelayMutationKey() {
  return ['delay', '/delay/{delay}', 'PATCH'] as const
}

export function getPatchDelayDelayMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.delay>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.delay>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.delay>['patch']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.delay>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.delay>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDelayDelayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delay(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDelayDelay<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.delay>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.delay>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.delay>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.delay>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.delay>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDelayDelayMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDeleteMutationKey() {
  return ['delete', '/delete', 'DELETE'] as const
}

export function getDeleteDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.delete.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.delete.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.delete.delete>[0]
      options?: Parameters<typeof client.delete.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delete.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.delete.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.delete.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.delete.delete>[0]
          options?: Parameters<typeof client.delete.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDenyQueryKey() {
  return ['deny', '/deny'] as const
}

export function getDenyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.deny.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deny.get>>['error'], null>,
>(options?: Parameters<typeof client.deny.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.deny.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDenyQueryKey>
  >({
    queryKey: getDenyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deny.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDeny<
  TData = Extract<Awaited<ReturnType<typeof client.deny.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deny.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.deny.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDenyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deny.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDenyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeny<
  TData = Extract<Awaited<ReturnType<typeof client.deny.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deny.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.deny.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDenyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deny.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDenyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDigestAuthQopUserPasswdQueryKey(
  params: Parameters<(typeof client)['digest-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['digest-auth']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['digest-auth']>>>[0],
) {
  return ['digest-auth', '/digest-auth/{qop}/{user}/{passwd}', params, params2, params3] as const
}

export function getDigestAuthQopUserPasswdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['digest-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['digest-auth']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['digest-auth']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDigestAuthQopUserPasswdQueryKey>
  >({
    queryKey: getDigestAuthQopUserPasswdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['digest-auth'](params)(params2)(params3).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDigestAuthQopUserPasswd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['digest-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['digest-auth']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['digest-auth']>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDigestAuthQopUserPasswdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDigestAuthQopUserPasswdQueryOptions<TData, TError>(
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

export function useSuspenseDigestAuthQopUserPasswd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['digest-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['digest-auth']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['digest-auth']>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDigestAuthQopUserPasswdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDigestAuthQopUserPasswdQueryOptions<TData, TError>(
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

export function getDigestAuthQopUserPasswdAlgorithmQueryKey(
  params: Parameters<(typeof client)['digest-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['digest-auth']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['digest-auth']>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>[0],
) {
  return [
    'digest-auth',
    '/digest-auth/{qop}/{user}/{passwd}/{algorithm}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getDigestAuthQopUserPasswdAlgorithmQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['digest-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['digest-auth']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['digest-auth']>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDigestAuthQopUserPasswdAlgorithmQueryKey>
  >({
    queryKey: getDigestAuthQopUserPasswdAlgorithmQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['digest-auth'](params)(params2)(params3)(params4).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDigestAuthQopUserPasswdAlgorithm<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['digest-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['digest-auth']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['digest-auth']>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDigestAuthQopUserPasswdAlgorithmQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDigestAuthQopUserPasswdAlgorithmQueryOptions<TData, TError>(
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

export function useSuspenseDigestAuthQopUserPasswdAlgorithm<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['digest-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['digest-auth']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['digest-auth']>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDigestAuthQopUserPasswdAlgorithmQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDigestAuthQopUserPasswdAlgorithmQueryOptions<TData, TError>(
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

export function getDigestAuthQopUserPasswdAlgorithmStaleAfterQueryKey(
  params: Parameters<(typeof client)['digest-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['digest-auth']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['digest-auth']>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
  >[0],
) {
  return [
    'digest-auth',
    '/digest-auth/{qop}/{user}/{passwd}/{algorithm}/{stale_after}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getDigestAuthQopUserPasswdAlgorithmStaleAfterQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['digest-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['digest-auth']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['digest-auth']>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDigestAuthQopUserPasswdAlgorithmStaleAfterQueryKey>
  >({
    queryKey: getDigestAuthQopUserPasswdAlgorithmStaleAfterQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['digest-auth'](params)(params2)(params3)(params4)(
        params5,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDigestAuthQopUserPasswdAlgorithmStaleAfter<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['digest-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['digest-auth']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['digest-auth']>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDigestAuthQopUserPasswdAlgorithmStaleAfterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDigestAuthQopUserPasswdAlgorithmStaleAfterQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        params5,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDigestAuthQopUserPasswdAlgorithmStaleAfter<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['digest-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['digest-auth']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['digest-auth']>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDigestAuthQopUserPasswdAlgorithmStaleAfterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['digest-auth']>>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDigestAuthQopUserPasswdAlgorithmStaleAfterQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        params5,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDripQueryKey(options?: Parameters<typeof client.drip.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['drip', '/drip', keyArgs] as const
}

export function getDripQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.drip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drip.get>>['error'], null>,
>(options?: Parameters<typeof client.drip.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.drip.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDripQueryKey>
  >({
    queryKey: getDripQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.drip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDrip<
  TData = Extract<Awaited<ReturnType<typeof client.drip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.drip.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDripQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDripQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDrip<
  TData = Extract<Awaited<ReturnType<typeof client.drip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.drip.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDripQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDripQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEncodingUtf8QueryKey() {
  return ['encoding', '/encoding/utf8'] as const
}

export function getEncodingUtf8QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.encoding.utf8.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.encoding.utf8.get>>['error'], null>,
>(options?: Parameters<typeof client.encoding.utf8.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.encoding.utf8.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEncodingUtf8QueryKey>
  >({
    queryKey: getEncodingUtf8QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.encoding.utf8.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEncodingUtf8<
  TData = Extract<Awaited<ReturnType<typeof client.encoding.utf8.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.encoding.utf8.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.encoding.utf8.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEncodingUtf8QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.encoding.utf8.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEncodingUtf8QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEncodingUtf8<
  TData = Extract<Awaited<ReturnType<typeof client.encoding.utf8.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.encoding.utf8.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.encoding.utf8.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEncodingUtf8QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.encoding.utf8.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEncodingUtf8QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEtagEtagQueryKey(params: Parameters<typeof client.etag>[0]) {
  return ['etag', '/etag/{etag}', params] as const
}

export function getEtagEtagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.etag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.etag>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.etag>[0],
  options?: Parameters<ReturnType<typeof client.etag>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.etag>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEtagEtagQueryKey>
  >({
    queryKey: getEtagEtagQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .etag(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEtagEtag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.etag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.etag>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.etag>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.etag>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtagEtagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.etag>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEtagEtagQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEtagEtag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.etag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.etag>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.etag>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.etag>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtagEtagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.etag>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEtagEtagQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetQueryKey() {
  return ['get', '/get'] as const
}

export function getGetQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get.get>>['error'], null>,
>(options?: Parameters<typeof client.get.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetQueryKey>
  >({
    queryKey: getGetQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGet<
  TData = Extract<Awaited<ReturnType<typeof client.get.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGet<
  TData = Extract<Awaited<ReturnType<typeof client.get.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGzipQueryKey() {
  return ['gzip', '/gzip'] as const
}

export function getGzipQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gzip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gzip.get>>['error'], null>,
>(options?: Parameters<typeof client.gzip.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gzip.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGzipQueryKey>
  >({
    queryKey: getGzipQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gzip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGzip<
  TData = Extract<Awaited<ReturnType<typeof client.gzip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gzip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gzip.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGzipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gzip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGzipQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGzip<
  TData = Extract<Awaited<ReturnType<typeof client.gzip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gzip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gzip.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGzipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gzip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGzipQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHeadersQueryKey() {
  return ['headers', '/headers'] as const
}

export function getHeadersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.headers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.headers.get>>['error'], null>,
>(options?: Parameters<typeof client.headers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.headers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeadersQueryKey>
  >({
    queryKey: getHeadersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.headers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeaders<
  TData = Extract<Awaited<ReturnType<typeof client.headers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.headers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.headers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.headers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeadersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeaders<
  TData = Extract<Awaited<ReturnType<typeof client.headers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.headers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.headers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.headers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeadersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHiddenBasicAuthUserPasswdQueryKey(
  params: Parameters<(typeof client)['hidden-basic-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['hidden-basic-auth']>>[0],
) {
  return ['hidden-basic-auth', '/hidden-basic-auth/{user}/{passwd}', params, params2] as const
}

export function getHiddenBasicAuthUserPasswdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hidden-basic-auth']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['hidden-basic-auth']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hidden-basic-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['hidden-basic-auth']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['hidden-basic-auth']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hidden-basic-auth']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHiddenBasicAuthUserPasswdQueryKey>
  >({
    queryKey: getHiddenBasicAuthUserPasswdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['hidden-basic-auth'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHiddenBasicAuthUserPasswd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hidden-basic-auth']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['hidden-basic-auth']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hidden-basic-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['hidden-basic-auth']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hidden-basic-auth']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHiddenBasicAuthUserPasswdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['hidden-basic-auth']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHiddenBasicAuthUserPasswdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHiddenBasicAuthUserPasswd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hidden-basic-auth']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['hidden-basic-auth']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hidden-basic-auth']>[0],
  params2: Parameters<ReturnType<(typeof client)['hidden-basic-auth']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hidden-basic-auth']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHiddenBasicAuthUserPasswdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['hidden-basic-auth']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHiddenBasicAuthUserPasswdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHtmlQueryKey() {
  return ['html', '/html'] as const
}

export function getHtmlQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.html.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.html.get>>['error'], null>,
>(options?: Parameters<typeof client.html.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.html.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHtmlQueryKey>
  >({
    queryKey: getHtmlQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.html.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHtml<
  TData = Extract<Awaited<ReturnType<typeof client.html.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.html.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.html.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.html.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHtmlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHtml<
  TData = Extract<Awaited<ReturnType<typeof client.html.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.html.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.html.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.html.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHtmlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getImageQueryKey() {
  return ['image', '/image'] as const
}

export function getImageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.image.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.image.get>>['error'], null>,
>(options?: Parameters<typeof client.image.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.image.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImageQueryKey>
  >({
    queryKey: getImageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.image.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useImage<
  TData = Extract<Awaited<ReturnType<typeof client.image.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.image.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.image.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.image.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getImageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseImage<
  TData = Extract<Awaited<ReturnType<typeof client.image.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.image.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.image.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.image.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getImageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getImageJpegQueryKey() {
  return ['image', '/image/jpeg'] as const
}

export function getImageJpegQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.image.jpeg.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.image.jpeg.get>>['error'], null>,
>(options?: Parameters<typeof client.image.jpeg.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.image.jpeg.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImageJpegQueryKey>
  >({
    queryKey: getImageJpegQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.image.jpeg.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useImageJpeg<
  TData = Extract<Awaited<ReturnType<typeof client.image.jpeg.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.image.jpeg.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.image.jpeg.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImageJpegQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.image.jpeg.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getImageJpegQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseImageJpeg<
  TData = Extract<Awaited<ReturnType<typeof client.image.jpeg.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.image.jpeg.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.image.jpeg.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImageJpegQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.image.jpeg.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getImageJpegQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getImagePngQueryKey() {
  return ['image', '/image/png'] as const
}

export function getImagePngQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.image.png.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.image.png.get>>['error'], null>,
>(options?: Parameters<typeof client.image.png.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.image.png.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImagePngQueryKey>
  >({
    queryKey: getImagePngQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.image.png.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useImagePng<
  TData = Extract<Awaited<ReturnType<typeof client.image.png.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.image.png.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.image.png.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImagePngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.image.png.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getImagePngQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseImagePng<
  TData = Extract<Awaited<ReturnType<typeof client.image.png.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.image.png.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.image.png.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImagePngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.image.png.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getImagePngQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getImageSvgQueryKey() {
  return ['image', '/image/svg'] as const
}

export function getImageSvgQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.image.svg.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.image.svg.get>>['error'], null>,
>(options?: Parameters<typeof client.image.svg.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.image.svg.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImageSvgQueryKey>
  >({
    queryKey: getImageSvgQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.image.svg.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useImageSvg<
  TData = Extract<Awaited<ReturnType<typeof client.image.svg.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.image.svg.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.image.svg.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImageSvgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.image.svg.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getImageSvgQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseImageSvg<
  TData = Extract<Awaited<ReturnType<typeof client.image.svg.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.image.svg.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.image.svg.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImageSvgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.image.svg.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getImageSvgQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getImageWebpQueryKey() {
  return ['image', '/image/webp'] as const
}

export function getImageWebpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.image.webp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.image.webp.get>>['error'], null>,
>(options?: Parameters<typeof client.image.webp.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.image.webp.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImageWebpQueryKey>
  >({
    queryKey: getImageWebpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.image.webp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useImageWebp<
  TData = Extract<Awaited<ReturnType<typeof client.image.webp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.image.webp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.image.webp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImageWebpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.image.webp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getImageWebpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseImageWebp<
  TData = Extract<Awaited<ReturnType<typeof client.image.webp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.image.webp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.image.webp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImageWebpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.image.webp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getImageWebpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIpQueryKey() {
  return ['ip', '/ip'] as const
}

export function getIpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip.get>>['error'], null>,
>(options?: Parameters<typeof client.ip.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ip.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpQueryKey>
  >({
    queryKey: getIpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIp<
  TData = Extract<Awaited<ReturnType<typeof client.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ip.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIp<
  TData = Extract<Awaited<ReturnType<typeof client.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ip.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJsonQueryKey() {
  return ['json', '/json'] as const
}

export function getJsonQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.json.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.json.get>>['error'], null>,
>(options?: Parameters<typeof client.json.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.json.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJsonQueryKey>
  >({
    queryKey: getJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.json.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useJson<
  TData = Extract<Awaited<ReturnType<typeof client.json.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.json.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.json.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.json.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJson<
  TData = Extract<Awaited<ReturnType<typeof client.json.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.json.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.json.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.json.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLinksNOffsetQueryKey(
  params: Parameters<typeof client.links>[0],
  params2: Parameters<ReturnType<typeof client.links>>[0],
) {
  return ['links', '/links/{n}/{offset}', params, params2] as const
}

export function getLinksNOffsetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.links>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.links>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.links>[0],
  params2: Parameters<ReturnType<typeof client.links>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.links>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.links>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLinksNOffsetQueryKey>
  >({
    queryKey: getLinksNOffsetQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .links(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLinksNOffset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.links>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.links>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.links>[0],
  params2: Parameters<ReturnType<typeof client.links>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.links>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLinksNOffsetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.links>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLinksNOffsetQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLinksNOffset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.links>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.links>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.links>[0],
  params2: Parameters<ReturnType<typeof client.links>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.links>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLinksNOffsetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.links>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLinksNOffsetQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchPatchMutationKey() {
  return ['patch', '/patch', 'PATCH'] as const
}

export function getPatchPatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.patch.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.patch.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.patch.patch>[0]
      options?: Parameters<typeof client.patch.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.patch.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPatch<
  TError = Exclude<Awaited<ReturnType<typeof client.patch.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.patch.patch>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.patch.patch>[0]
          options?: Parameters<typeof client.patch.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPostMutationKey() {
  return ['post', '/post', 'POST'] as const
}

export function getPostPostMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.post.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.post.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.post.post>[0]
      options?: Parameters<typeof client.post.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPost<
  TError = Exclude<Awaited<ReturnType<typeof client.post.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.post.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.post.post>[0]
          options?: Parameters<typeof client.post.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutPutMutationKey() {
  return ['put', '/put', 'PUT'] as const
}

export function getPutPutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.put.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.put.put>>, { error: null }>['data'],
    TError,
    { body?: Parameters<typeof client.put.put>[0]; options?: Parameters<typeof client.put.put>[1] },
    TOnMutateResult
  >({
    mutationKey: getPutPutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.put.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPut<
  TError = Exclude<Awaited<ReturnType<typeof client.put.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.put.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.put.put>[0]
          options?: Parameters<typeof client.put.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRangeNumbytesQueryKey(params: Parameters<typeof client.range>[0]) {
  return ['range', '/range/{numbytes}', params] as const
}

export function getRangeNumbytesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.range>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.range>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.range>[0],
  options?: Parameters<ReturnType<typeof client.range>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.range>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRangeNumbytesQueryKey>
  >({
    queryKey: getRangeNumbytesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .range(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRangeNumbytes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.range>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.range>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.range>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.range>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRangeNumbytesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.range>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRangeNumbytesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRangeNumbytes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.range>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.range>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.range>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.range>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRangeNumbytesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.range>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRangeNumbytesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRedirectToQueryKey(
  options: Parameters<(typeof client)['redirect-to']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['redirect-to', '/redirect-to', keyArgs] as const
}

export function getRedirectToQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['redirect-to']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['redirect-to']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['redirect-to']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['redirect-to']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRedirectToQueryKey>
  >({
    queryKey: getRedirectToQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['redirect-to'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRedirectTo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['redirect-to']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['redirect-to']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['redirect-to']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRedirectToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['redirect-to']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRedirectToQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRedirectTo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['redirect-to']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['redirect-to']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['redirect-to']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRedirectToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['redirect-to']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRedirectToQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutRedirectToMutationKey() {
  return ['redirect-to', '/redirect-to', 'PUT'] as const
}

export function getPutRedirectToMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['redirect-to']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['redirect-to']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['redirect-to']['put']>[0]
      options?: Parameters<(typeof client)['redirect-to']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRedirectToMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['redirect-to'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRedirectTo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['redirect-to']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['redirect-to']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['redirect-to']['put']>[0]
          options?: Parameters<(typeof client)['redirect-to']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRedirectToMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRedirectToMutationKey() {
  return ['redirect-to', '/redirect-to', 'POST'] as const
}

export function getPostRedirectToMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['redirect-to']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['redirect-to']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['redirect-to']['post']>[0]
      options?: Parameters<(typeof client)['redirect-to']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRedirectToMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['redirect-to'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRedirectTo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['redirect-to']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['redirect-to']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['redirect-to']['post']>[0]
          options?: Parameters<(typeof client)['redirect-to']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRedirectToMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRedirectToMutationKey() {
  return ['redirect-to', '/redirect-to', 'DELETE'] as const
}

export function getDeleteRedirectToMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['redirect-to']['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['redirect-to']['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['redirect-to']['delete']>[0]
      options?: Parameters<(typeof client)['redirect-to']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRedirectToMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['redirect-to'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRedirectTo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['redirect-to']['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['redirect-to']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['redirect-to']['delete']>[0]
          options?: Parameters<(typeof client)['redirect-to']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRedirectToMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRedirectToMutationKey() {
  return ['redirect-to', '/redirect-to', 'PATCH'] as const
}

export function getPatchRedirectToMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['redirect-to']['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['redirect-to']['patch']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['redirect-to']['patch']>[0]
      options?: Parameters<(typeof client)['redirect-to']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRedirectToMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['redirect-to'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRedirectTo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['redirect-to']['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['redirect-to']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['redirect-to']['patch']>[0]
          options?: Parameters<(typeof client)['redirect-to']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRedirectToMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRedirectNQueryKey(params: Parameters<typeof client.redirect>[0]) {
  return ['redirect', '/redirect/{n}', params] as const
}

export function getRedirectNQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.redirect>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redirect>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.redirect>[0],
  options?: Parameters<ReturnType<typeof client.redirect>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.redirect>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRedirectNQueryKey>
  >({
    queryKey: getRedirectNQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .redirect(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRedirectN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.redirect>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redirect>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.redirect>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.redirect>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRedirectNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.redirect>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRedirectNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRedirectN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.redirect>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redirect>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.redirect>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.redirect>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRedirectNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.redirect>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRedirectNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRelativeRedirectNQueryKey(
  params: Parameters<(typeof client)['relative-redirect']>[0],
) {
  return ['relative-redirect', '/relative-redirect/{n}', params] as const
}

export function getRelativeRedirectNQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['relative-redirect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['relative-redirect']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['relative-redirect']>[0],
  options?: Parameters<ReturnType<(typeof client)['relative-redirect']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['relative-redirect']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRelativeRedirectNQueryKey>
  >({
    queryKey: getRelativeRedirectNQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['relative-redirect'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRelativeRedirectN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['relative-redirect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['relative-redirect']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['relative-redirect']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['relative-redirect']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRelativeRedirectNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['relative-redirect']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRelativeRedirectNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRelativeRedirectN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['relative-redirect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['relative-redirect']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['relative-redirect']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['relative-redirect']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRelativeRedirectNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['relative-redirect']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRelativeRedirectNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getResponseHeadersQueryKey(
  options?: Parameters<(typeof client)['response-headers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['response-headers', '/response-headers', keyArgs] as const
}

export function getResponseHeadersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['response-headers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['response-headers']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['response-headers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['response-headers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResponseHeadersQueryKey>
  >({
    queryKey: getResponseHeadersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['response-headers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResponseHeaders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['response-headers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['response-headers']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['response-headers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResponseHeadersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['response-headers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getResponseHeadersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResponseHeaders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['response-headers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['response-headers']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['response-headers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResponseHeadersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['response-headers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getResponseHeadersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostResponseHeadersMutationKey() {
  return ['response-headers', '/response-headers', 'POST'] as const
}

export function getPostResponseHeadersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['response-headers']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['response-headers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['response-headers']['post']>[0]
      options?: Parameters<(typeof client)['response-headers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResponseHeadersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['response-headers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResponseHeaders<
  TError = Exclude<Awaited<ReturnType<(typeof client)['response-headers']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['response-headers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['response-headers']['post']>[0]
          options?: Parameters<(typeof client)['response-headers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResponseHeadersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRobotsTxtQueryKey() {
  return ['robots.txt', '/robots.txt'] as const
}

export function getRobotsTxtQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['robots.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['robots.txt']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['robots.txt']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['robots.txt']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRobotsTxtQueryKey>
  >({
    queryKey: getRobotsTxtQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['robots.txt'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRobotsTxt<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['robots.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['robots.txt']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['robots.txt']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRobotsTxtQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['robots.txt']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRobotsTxtQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRobotsTxt<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['robots.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['robots.txt']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['robots.txt']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRobotsTxtQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['robots.txt']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRobotsTxtQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatusCodesQueryKey(params: Parameters<typeof client.status>[0]) {
  return ['status', '/status/{codes}', params] as const
}

export function getStatusCodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.status>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.status>[0],
  options?: Parameters<ReturnType<typeof client.status>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.status>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusCodesQueryKey>
  >({
    queryKey: getStatusCodesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .status(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatusCodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.status>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.status>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatusCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatusCodesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatusCodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.status>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.status>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatusCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatusCodesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutStatusCodesMutationKey() {
  return ['status', '/status/{codes}', 'PUT'] as const
}

export function getPutStatusCodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.status>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.status>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.status>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.status>['put']>[0]
      options?: Parameters<ReturnType<typeof client.status>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStatusCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.status(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStatusCodes<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.status>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.status>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.status>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.status>['put']>[0]
          options?: Parameters<ReturnType<typeof client.status>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutStatusCodesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStatusCodesMutationKey() {
  return ['status', '/status/{codes}', 'POST'] as const
}

export function getPostStatusCodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.status>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.status>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.status>['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.status>['post']>[0]
      options?: Parameters<ReturnType<typeof client.status>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStatusCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.status(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStatusCodes<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.status>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.status>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.status>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.status>['post']>[0]
          options?: Parameters<ReturnType<typeof client.status>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStatusCodesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteStatusCodesMutationKey() {
  return ['status', '/status/{codes}', 'DELETE'] as const
}

export function getDeleteStatusCodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.status>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.status>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.status>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.status>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.status>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStatusCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.status(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStatusCodes<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.status>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.status>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.status>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.status>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.status>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStatusCodesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchStatusCodesMutationKey() {
  return ['status', '/status/{codes}', 'PATCH'] as const
}

export function getPatchStatusCodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.status>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.status>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.status>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.status>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.status>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchStatusCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.status(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchStatusCodes<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.status>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.status>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.status>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.status>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.status>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchStatusCodesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStreamBytesNQueryKey(params: Parameters<(typeof client)['stream-bytes']>[0]) {
  return ['stream-bytes', '/stream-bytes/{n}', params] as const
}

export function getStreamBytesNQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['stream-bytes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['stream-bytes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['stream-bytes']>[0],
  options?: Parameters<ReturnType<(typeof client)['stream-bytes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['stream-bytes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStreamBytesNQueryKey>
  >({
    queryKey: getStreamBytesNQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['stream-bytes'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStreamBytesN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['stream-bytes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['stream-bytes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['stream-bytes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['stream-bytes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStreamBytesNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['stream-bytes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStreamBytesNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStreamBytesN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['stream-bytes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['stream-bytes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['stream-bytes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['stream-bytes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStreamBytesNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['stream-bytes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStreamBytesNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStreamNQueryKey(params: Parameters<typeof client.stream>[0]) {
  return ['stream', '/stream/{n}', params] as const
}

export function getStreamNQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stream>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stream>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stream>[0],
  options?: Parameters<ReturnType<typeof client.stream>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stream>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStreamNQueryKey>
  >({
    queryKey: getStreamNQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stream(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStreamN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stream>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stream>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stream>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stream>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStreamNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stream>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStreamNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStreamN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stream>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stream>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stream>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stream>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStreamNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stream>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStreamNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserAgentQueryKey() {
  return ['user-agent', '/user-agent'] as const
}

export function getUserAgentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-agent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['user-agent']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['user-agent']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['user-agent']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserAgentQueryKey>
  >({
    queryKey: getUserAgentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['user-agent'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserAgent<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-agent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['user-agent']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['user-agent']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserAgentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['user-agent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserAgentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserAgent<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-agent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['user-agent']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['user-agent']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserAgentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['user-agent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserAgentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUuidQueryKey() {
  return ['uuid', '/uuid'] as const
}

export function getUuidQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.uuid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.uuid.get>>['error'], null>,
>(options?: Parameters<typeof client.uuid.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.uuid.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUuidQueryKey>
  >({
    queryKey: getUuidQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.uuid.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUuid<
  TData = Extract<Awaited<ReturnType<typeof client.uuid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.uuid.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.uuid.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.uuid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUuidQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUuid<
  TData = Extract<Awaited<ReturnType<typeof client.uuid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.uuid.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.uuid.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.uuid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUuidQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getXmlQueryKey() {
  return ['xml', '/xml'] as const
}

export function getXmlQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.xml.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.xml.get>>['error'], null>,
>(options?: Parameters<typeof client.xml.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.xml.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getXmlQueryKey>
  >({
    queryKey: getXmlQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.xml.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useXml<
  TData = Extract<Awaited<ReturnType<typeof client.xml.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.xml.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.xml.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getXmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.xml.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getXmlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseXml<
  TData = Extract<Awaited<ReturnType<typeof client.xml.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.xml.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.xml.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getXmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.xml.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getXmlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
