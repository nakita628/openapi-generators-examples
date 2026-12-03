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

export function getBadWordFilterKey() {
  return ['bad-word-filter'] as const
}

export function getBinListDownloadKey() {
  return ['bin-list-download'] as const
}

export function getBinLookupKey() {
  return ['bin-lookup'] as const
}

export function getBrowserBotKey() {
  return ['browser-bot'] as const
}

export function getConvertKey() {
  return ['convert'] as const
}

export function getEmailValidateKey() {
  return ['email-validate'] as const
}

export function getEmailVerifyKey() {
  return ['email-verify'] as const
}

export function getGeocodeAddressKey() {
  return ['geocode-address'] as const
}

export function getGeocodeReverseKey() {
  return ['geocode-reverse'] as const
}

export function getHlrLookupKey() {
  return ['hlr-lookup'] as const
}

export function getHostReputationKey() {
  return ['host-reputation'] as const
}

export function getHtmlCleanKey() {
  return ['html-clean'] as const
}

export function getHtmlRenderKey() {
  return ['html-render'] as const
}

export function getImageResizeKey() {
  return ['image-resize'] as const
}

export function getImageWatermarkKey() {
  return ['image-watermark'] as const
}

export function getIpBlocklistKey() {
  return ['ip-blocklist'] as const
}

export function getIpBlocklistDownloadKey() {
  return ['ip-blocklist-download'] as const
}

export function getIpInfoKey() {
  return ['ip-info'] as const
}

export function getIpProbeKey() {
  return ['ip-probe'] as const
}

export function getPhonePlaybackKey() {
  return ['phone-playback'] as const
}

export function getPhoneValidateKey() {
  return ['phone-validate'] as const
}

export function getPhoneVerifyKey() {
  return ['phone-verify'] as const
}

export function getQrCodeKey() {
  return ['qr-code'] as const
}

export function getSmsVerifyKey() {
  return ['sms-verify'] as const
}

export function getUaLookupKey() {
  return ['ua-lookup'] as const
}

export function getUrlInfoKey() {
  return ['url-info'] as const
}

export function getVerifySecurityCodeKey() {
  return ['verify-security-code'] as const
}

export function getPostBadWordFilterMutationKey() {
  return ['bad-word-filter', '/bad-word-filter', 'POST'] as const
}

export function getPostBadWordFilterMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['bad-word-filter']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['bad-word-filter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['bad-word-filter']['post']>[0]
      options?: Parameters<(typeof client)['bad-word-filter']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBadWordFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['bad-word-filter'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBadWordFilter<
  TError = Exclude<Awaited<ReturnType<(typeof client)['bad-word-filter']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['bad-word-filter']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['bad-word-filter']['post']>[0]
          options?: Parameters<(typeof client)['bad-word-filter']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBadWordFilterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBinListDownloadQueryKey(
  options?: Parameters<(typeof client)['bin-list-download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bin-list-download', '/bin-list-download', keyArgs] as const
}

export function getBinListDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bin-list-download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['bin-list-download']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['bin-list-download']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['bin-list-download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBinListDownloadQueryKey>
  >({
    queryKey: getBinListDownloadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['bin-list-download'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBinListDownload<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bin-list-download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['bin-list-download']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['bin-list-download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBinListDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['bin-list-download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBinListDownloadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBinListDownload<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bin-list-download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['bin-list-download']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['bin-list-download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBinListDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['bin-list-download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBinListDownloadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBinLookupQueryKey(options: Parameters<(typeof client)['bin-lookup']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bin-lookup', '/bin-lookup', keyArgs] as const
}

export function getBinLookupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bin-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['bin-lookup']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['bin-lookup']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['bin-lookup']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBinLookupQueryKey>
  >({
    queryKey: getBinLookupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['bin-lookup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBinLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bin-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['bin-lookup']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['bin-lookup']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBinLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['bin-lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBinLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBinLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bin-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['bin-lookup']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['bin-lookup']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBinLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['bin-lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBinLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBrowserBotMutationKey() {
  return ['browser-bot', '/browser-bot', 'POST'] as const
}

export function getPostBrowserBotMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['browser-bot']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['browser-bot']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['browser-bot']['post']>[0]
      options?: Parameters<(typeof client)['browser-bot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBrowserBotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['browser-bot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBrowserBot<
  TError = Exclude<Awaited<ReturnType<(typeof client)['browser-bot']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['browser-bot']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['browser-bot']['post']>[0]
          options?: Parameters<(typeof client)['browser-bot']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBrowserBotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConvertQueryKey(options: Parameters<typeof client.convert.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['convert', '/convert', keyArgs] as const
}

export function getConvertQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.convert.get>>['error'], null>,
>(options: Parameters<typeof client.convert.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConvertQueryKey>
  >({
    queryKey: getConvertQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.convert.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConvert<
  TData = Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.convert.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConvertQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.convert.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getConvertQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConvert<
  TData = Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.convert.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConvertQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.convert.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getConvertQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEmailValidateQueryKey(
  options: Parameters<(typeof client)['email-validate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['email-validate', '/email-validate', keyArgs] as const
}

export function getEmailValidateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['email-validate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['email-validate']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['email-validate']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['email-validate']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailValidateQueryKey>
  >({
    queryKey: getEmailValidateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['email-validate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEmailValidate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['email-validate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['email-validate']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['email-validate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['email-validate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEmailValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmailValidate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['email-validate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['email-validate']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['email-validate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['email-validate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEmailValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEmailVerifyQueryKey(
  options: Parameters<(typeof client)['email-verify']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['email-verify', '/email-verify', keyArgs] as const
}

export function getEmailVerifyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['email-verify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['email-verify']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['email-verify']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['email-verify']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailVerifyQueryKey>
  >({
    queryKey: getEmailVerifyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['email-verify'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEmailVerify<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['email-verify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['email-verify']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['email-verify']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailVerifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['email-verify']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEmailVerifyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmailVerify<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['email-verify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['email-verify']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['email-verify']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailVerifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['email-verify']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEmailVerifyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGeocodeAddressQueryKey(
  options?: Parameters<(typeof client)['geocode-address']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['geocode-address', '/geocode-address', keyArgs] as const
}

export function getGeocodeAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['geocode-address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['geocode-address']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['geocode-address']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['geocode-address']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGeocodeAddressQueryKey>
  >({
    queryKey: getGeocodeAddressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['geocode-address'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGeocodeAddress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['geocode-address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['geocode-address']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['geocode-address']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGeocodeAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['geocode-address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGeocodeAddressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGeocodeAddress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['geocode-address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['geocode-address']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['geocode-address']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGeocodeAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['geocode-address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGeocodeAddressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGeocodeReverseQueryKey(
  options: Parameters<(typeof client)['geocode-reverse']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['geocode-reverse', '/geocode-reverse', keyArgs] as const
}

export function getGeocodeReverseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['geocode-reverse']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['geocode-reverse']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['geocode-reverse']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['geocode-reverse']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGeocodeReverseQueryKey>
  >({
    queryKey: getGeocodeReverseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['geocode-reverse'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGeocodeReverse<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['geocode-reverse']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['geocode-reverse']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['geocode-reverse']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGeocodeReverseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['geocode-reverse']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGeocodeReverseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGeocodeReverse<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['geocode-reverse']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['geocode-reverse']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['geocode-reverse']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGeocodeReverseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['geocode-reverse']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGeocodeReverseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHlrLookupQueryKey(options: Parameters<(typeof client)['hlr-lookup']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hlr-lookup', '/hlr-lookup', keyArgs] as const
}

export function getHlrLookupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['hlr-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['hlr-lookup']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['hlr-lookup']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['hlr-lookup']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHlrLookupQueryKey>
  >({
    queryKey: getHlrLookupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['hlr-lookup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHlrLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['hlr-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['hlr-lookup']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['hlr-lookup']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHlrLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['hlr-lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHlrLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHlrLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['hlr-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['hlr-lookup']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['hlr-lookup']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHlrLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['hlr-lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHlrLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHostReputationQueryKey(
  options: Parameters<(typeof client)['host-reputation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['host-reputation', '/host-reputation', keyArgs] as const
}

export function getHostReputationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['host-reputation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['host-reputation']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['host-reputation']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['host-reputation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHostReputationQueryKey>
  >({
    queryKey: getHostReputationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['host-reputation'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHostReputation<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['host-reputation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['host-reputation']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['host-reputation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHostReputationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['host-reputation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHostReputationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHostReputation<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['host-reputation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['host-reputation']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['host-reputation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHostReputationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['host-reputation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHostReputationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostHtmlCleanMutationKey() {
  return ['html-clean', '/html-clean', 'POST'] as const
}

export function getPostHtmlCleanMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['html-clean']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['html-clean']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['html-clean']['post']>[0]
      options?: Parameters<(typeof client)['html-clean']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHtmlCleanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['html-clean'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHtmlClean<
  TError = Exclude<Awaited<ReturnType<(typeof client)['html-clean']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['html-clean']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['html-clean']['post']>[0]
          options?: Parameters<(typeof client)['html-clean']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHtmlCleanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostHtmlRenderMutationKey() {
  return ['html-render', '/html-render', 'POST'] as const
}

export function getPostHtmlRenderMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['html-render']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['html-render']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['html-render']['post']>[0]
      options?: Parameters<(typeof client)['html-render']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHtmlRenderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['html-render'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHtmlRender<
  TError = Exclude<Awaited<ReturnType<(typeof client)['html-render']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['html-render']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['html-render']['post']>[0]
          options?: Parameters<(typeof client)['html-render']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHtmlRenderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostImageResizeMutationKey() {
  return ['image-resize', '/image-resize', 'POST'] as const
}

export function getPostImageResizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['image-resize']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['image-resize']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['image-resize']['post']>[0]
      options?: Parameters<(typeof client)['image-resize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImageResizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['image-resize'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImageResize<
  TError = Exclude<Awaited<ReturnType<(typeof client)['image-resize']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['image-resize']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['image-resize']['post']>[0]
          options?: Parameters<(typeof client)['image-resize']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImageResizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostImageWatermarkMutationKey() {
  return ['image-watermark', '/image-watermark', 'POST'] as const
}

export function getPostImageWatermarkMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['image-watermark']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['image-watermark']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['image-watermark']['post']>[0]
      options?: Parameters<(typeof client)['image-watermark']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImageWatermarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['image-watermark'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImageWatermark<
  TError = Exclude<Awaited<ReturnType<(typeof client)['image-watermark']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['image-watermark']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['image-watermark']['post']>[0]
          options?: Parameters<(typeof client)['image-watermark']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImageWatermarkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpBlocklistQueryKey(
  options: Parameters<(typeof client)['ip-blocklist']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ip-blocklist', '/ip-blocklist', keyArgs] as const
}

export function getIpBlocklistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ip-blocklist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip-blocklist']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['ip-blocklist']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['ip-blocklist']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpBlocklistQueryKey>
  >({
    queryKey: getIpBlocklistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['ip-blocklist'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpBlocklist<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ip-blocklist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip-blocklist']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['ip-blocklist']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpBlocklistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['ip-blocklist']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getIpBlocklistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpBlocklist<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ip-blocklist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip-blocklist']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['ip-blocklist']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpBlocklistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['ip-blocklist']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getIpBlocklistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIpBlocklistDownloadQueryKey(
  options?: Parameters<(typeof client)['ip-blocklist-download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ip-blocklist-download', '/ip-blocklist-download', keyArgs] as const
}

export function getIpBlocklistDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ip-blocklist-download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ip-blocklist-download']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['ip-blocklist-download']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['ip-blocklist-download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpBlocklistDownloadQueryKey>
  >({
    queryKey: getIpBlocklistDownloadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['ip-blocklist-download'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpBlocklistDownload<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ip-blocklist-download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ip-blocklist-download']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['ip-blocklist-download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpBlocklistDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['ip-blocklist-download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpBlocklistDownloadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpBlocklistDownload<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ip-blocklist-download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ip-blocklist-download']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['ip-blocklist-download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpBlocklistDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['ip-blocklist-download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpBlocklistDownloadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIpInfoQueryKey(options: Parameters<(typeof client)['ip-info']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ip-info', '/ip-info', keyArgs] as const
}

export function getIpInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['ip-info']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip-info']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['ip-info']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['ip-info']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpInfoQueryKey>
  >({
    queryKey: getIpInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['ip-info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpInfo<
  TData = Extract<Awaited<ReturnType<(typeof client)['ip-info']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip-info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['ip-info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['ip-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getIpInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpInfo<
  TData = Extract<Awaited<ReturnType<(typeof client)['ip-info']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip-info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['ip-info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['ip-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getIpInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIpProbeQueryKey(options: Parameters<(typeof client)['ip-probe']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ip-probe', '/ip-probe', keyArgs] as const
}

export function getIpProbeQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['ip-probe']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip-probe']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['ip-probe']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['ip-probe']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpProbeQueryKey>
  >({
    queryKey: getIpProbeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['ip-probe'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpProbe<
  TData = Extract<Awaited<ReturnType<(typeof client)['ip-probe']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip-probe']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['ip-probe']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpProbeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['ip-probe']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getIpProbeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpProbe<
  TData = Extract<Awaited<ReturnType<(typeof client)['ip-probe']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip-probe']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['ip-probe']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpProbeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['ip-probe']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getIpProbeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPhonePlaybackMutationKey() {
  return ['phone-playback', '/phone-playback', 'POST'] as const
}

export function getPostPhonePlaybackMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-playback']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-playback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['phone-playback']['post']>[0]
      options?: Parameters<(typeof client)['phone-playback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhonePlaybackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-playback'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhonePlayback<
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-playback']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-playback']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['phone-playback']['post']>[0]
          options?: Parameters<(typeof client)['phone-playback']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhonePlaybackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneValidateQueryKey(
  options: Parameters<(typeof client)['phone-validate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone-validate', '/phone-validate', keyArgs] as const
}

export function getPhoneValidateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['phone-validate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-validate']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['phone-validate']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['phone-validate']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneValidateQueryKey>
  >({
    queryKey: getPhoneValidateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['phone-validate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePhoneValidate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['phone-validate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-validate']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-validate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['phone-validate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPhoneValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePhoneValidate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['phone-validate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-validate']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-validate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['phone-validate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPhoneValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPhoneVerifyMutationKey() {
  return ['phone-verify', '/phone-verify', 'POST'] as const
}

export function getPostPhoneVerifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-verify']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['phone-verify']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['phone-verify']['post']>[0]
      options?: Parameters<(typeof client)['phone-verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-verify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneVerify<
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-verify']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-verify']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['phone-verify']['post']>[0]
          options?: Parameters<(typeof client)['phone-verify']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneVerifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQrCodeMutationKey() {
  return ['qr-code', '/qr-code', 'POST'] as const
}

export function getPostQrCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['qr-code']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['qr-code']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['qr-code']['post']>[0]
      options?: Parameters<(typeof client)['qr-code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQrCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['qr-code'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQrCode<
  TError = Exclude<Awaited<ReturnType<(typeof client)['qr-code']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['qr-code']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['qr-code']['post']>[0]
          options?: Parameters<(typeof client)['qr-code']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQrCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSmsVerifyMutationKey() {
  return ['sms-verify', '/sms-verify', 'POST'] as const
}

export function getPostSmsVerifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sms-verify']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['sms-verify']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['sms-verify']['post']>[0]
      options?: Parameters<(typeof client)['sms-verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sms-verify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsVerify<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sms-verify']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['sms-verify']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['sms-verify']['post']>[0]
          options?: Parameters<(typeof client)['sms-verify']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSmsVerifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUaLookupQueryKey(options: Parameters<(typeof client)['ua-lookup']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ua-lookup', '/ua-lookup', keyArgs] as const
}

export function getUaLookupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ua-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ua-lookup']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['ua-lookup']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['ua-lookup']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUaLookupQueryKey>
  >({
    queryKey: getUaLookupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['ua-lookup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUaLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ua-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ua-lookup']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['ua-lookup']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUaLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['ua-lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUaLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUaLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ua-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ua-lookup']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['ua-lookup']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUaLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['ua-lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUaLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUrlInfoQueryKey(options: Parameters<(typeof client)['url-info']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['url-info', '/url-info', keyArgs] as const
}

export function getUrlInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['url-info']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['url-info']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['url-info']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['url-info']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUrlInfoQueryKey>
  >({
    queryKey: getUrlInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['url-info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUrlInfo<
  TData = Extract<Awaited<ReturnType<(typeof client)['url-info']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['url-info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['url-info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUrlInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['url-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUrlInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUrlInfo<
  TData = Extract<Awaited<ReturnType<(typeof client)['url-info']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['url-info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['url-info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUrlInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['url-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUrlInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVerifySecurityCodeQueryKey(
  options: Parameters<(typeof client)['verify-security-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['verify-security-code', '/verify-security-code', keyArgs] as const
}

export function getVerifySecurityCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['verify-security-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['verify-security-code']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['verify-security-code']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['verify-security-code']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVerifySecurityCodeQueryKey>
  >({
    queryKey: getVerifySecurityCodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['verify-security-code'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVerifySecurityCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['verify-security-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['verify-security-code']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['verify-security-code']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVerifySecurityCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['verify-security-code']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getVerifySecurityCodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVerifySecurityCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['verify-security-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['verify-security-code']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['verify-security-code']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVerifySecurityCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['verify-security-code']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getVerifySecurityCodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
