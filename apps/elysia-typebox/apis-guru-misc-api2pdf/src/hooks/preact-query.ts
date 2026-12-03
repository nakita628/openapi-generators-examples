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

export function getChromeKey() {
  return ['chrome'] as const
}

export function getLibreofficeKey() {
  return ['libreoffice'] as const
}

export function getMergeKey() {
  return ['merge'] as const
}

export function getWkhtmltopdfKey() {
  return ['wkhtmltopdf'] as const
}

export function getZebraKey() {
  return ['zebra'] as const
}

export function getPostChromeHtmlMutationKey() {
  return ['chrome', '/chrome/html', 'POST'] as const
}

export function getPostChromeHtmlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chrome.html.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chrome.html.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chrome.html.post>[0]
      options?: Parameters<typeof client.chrome.html.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChromeHtmlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chrome.html.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChromeHtml<
  TError = Exclude<Awaited<ReturnType<typeof client.chrome.html.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chrome.html.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.chrome.html.post>[0]
          options?: Parameters<typeof client.chrome.html.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChromeHtmlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChromeUrlQueryKey(options: Parameters<typeof client.chrome.url.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chrome', '/chrome/url', keyArgs] as const
}

export function getChromeUrlQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chrome.url.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chrome.url.get>>['error'], null>,
>(options: Parameters<typeof client.chrome.url.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chrome.url.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChromeUrlQueryKey>
  >({
    queryKey: getChromeUrlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chrome.url.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChromeUrl<
  TData = Extract<Awaited<ReturnType<typeof client.chrome.url.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chrome.url.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chrome.url.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChromeUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chrome.url.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getChromeUrlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChromeUrl<
  TData = Extract<Awaited<ReturnType<typeof client.chrome.url.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chrome.url.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chrome.url.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChromeUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chrome.url.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getChromeUrlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostChromeUrlMutationKey() {
  return ['chrome', '/chrome/url', 'POST'] as const
}

export function getPostChromeUrlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chrome.url.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chrome.url.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chrome.url.post>[0]
      options?: Parameters<typeof client.chrome.url.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChromeUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chrome.url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChromeUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.chrome.url.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chrome.url.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.chrome.url.post>[0]
          options?: Parameters<typeof client.chrome.url.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChromeUrlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLibreofficeConvertMutationKey() {
  return ['libreoffice', '/libreoffice/convert', 'POST'] as const
}

export function getPostLibreofficeConvertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.libreoffice.convert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.libreoffice.convert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.libreoffice.convert.post>[0]
      options?: Parameters<typeof client.libreoffice.convert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibreofficeConvertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.libreoffice.convert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLibreofficeConvert<
  TError = Exclude<Awaited<ReturnType<typeof client.libreoffice.convert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.libreoffice.convert.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.libreoffice.convert.post>[0]
          options?: Parameters<typeof client.libreoffice.convert.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLibreofficeConvertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMergeMutationKey() {
  return ['merge', '/merge', 'POST'] as const
}

export function getPostMergeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.merge.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.merge.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.merge.post>[0]
      options?: Parameters<typeof client.merge.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerge<
  TError = Exclude<Awaited<ReturnType<typeof client.merge.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.merge.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.merge.post>[0]
          options?: Parameters<typeof client.merge.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMergeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWkhtmltopdfHtmlMutationKey() {
  return ['wkhtmltopdf', '/wkhtmltopdf/html', 'POST'] as const
}

export function getPostWkhtmltopdfHtmlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wkhtmltopdf.html.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.html.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.wkhtmltopdf.html.post>[0]
      options?: Parameters<typeof client.wkhtmltopdf.html.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWkhtmltopdfHtmlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wkhtmltopdf.html.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWkhtmltopdfHtml<
  TError = Exclude<Awaited<ReturnType<typeof client.wkhtmltopdf.html.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.html.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.wkhtmltopdf.html.post>[0]
          options?: Parameters<typeof client.wkhtmltopdf.html.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWkhtmltopdfHtmlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWkhtmltopdfUrlQueryKey(
  options: Parameters<typeof client.wkhtmltopdf.url.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wkhtmltopdf', '/wkhtmltopdf/url', keyArgs] as const
}

export function getWkhtmltopdfUrlQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.url.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wkhtmltopdf.url.get>>['error'], null>,
>(options: Parameters<typeof client.wkhtmltopdf.url.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.url.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWkhtmltopdfUrlQueryKey>
  >({
    queryKey: getWkhtmltopdfUrlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wkhtmltopdf.url.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWkhtmltopdfUrl<
  TData = Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.url.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wkhtmltopdf.url.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.url.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWkhtmltopdfUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wkhtmltopdf.url.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWkhtmltopdfUrlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWkhtmltopdfUrl<
  TData = Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.url.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wkhtmltopdf.url.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.url.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWkhtmltopdfUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wkhtmltopdf.url.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWkhtmltopdfUrlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWkhtmltopdfUrlMutationKey() {
  return ['wkhtmltopdf', '/wkhtmltopdf/url', 'POST'] as const
}

export function getPostWkhtmltopdfUrlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wkhtmltopdf.url.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.url.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.wkhtmltopdf.url.post>[0]
      options?: Parameters<typeof client.wkhtmltopdf.url.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWkhtmltopdfUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wkhtmltopdf.url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWkhtmltopdfUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.wkhtmltopdf.url.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.url.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.wkhtmltopdf.url.post>[0]
          options?: Parameters<typeof client.wkhtmltopdf.url.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWkhtmltopdfUrlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getZebraQueryKey(options: Parameters<typeof client.zebra.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['zebra', '/zebra', keyArgs] as const
}

export function getZebraQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.zebra.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.zebra.get>>['error'], null>,
>(options: Parameters<typeof client.zebra.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.zebra.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getZebraQueryKey>
  >({
    queryKey: getZebraQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.zebra.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useZebra<
  TData = Extract<Awaited<ReturnType<typeof client.zebra.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.zebra.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.zebra.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getZebraQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.zebra.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getZebraQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseZebra<
  TData = Extract<Awaited<ReturnType<typeof client.zebra.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.zebra.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.zebra.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getZebraQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.zebra.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getZebraQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
