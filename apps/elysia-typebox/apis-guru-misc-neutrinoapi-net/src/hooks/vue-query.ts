import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getBinListDownloadQueryOptions(
  options?: Parameters<(typeof client)['bin-list-download']['get']>[0],
) {
  return {
    queryKey: getBinListDownloadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['bin-list-download'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['bin-list-download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['bin-list-download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBinListDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['bin-list-download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBinListDownloadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['bin-list-download'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBinLookupQueryKey(options: Parameters<(typeof client)['bin-lookup']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bin-lookup', '/bin-lookup', keyArgs] as const
}

export function getBinLookupQueryOptions(
  options: Parameters<(typeof client)['bin-lookup']['get']>[0],
) {
  return {
    queryKey: getBinLookupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['bin-lookup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['bin-lookup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['bin-lookup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBinLookupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['bin-lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBinLookupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['bin-lookup'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getConvertQueryOptions(options: Parameters<typeof client.convert.get>[0]) {
  return {
    queryKey: getConvertQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.convert.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConvert<
  TData = Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.convert.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
          ReturnType<typeof getConvertQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.convert.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConvertQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.convert.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEmailValidateQueryKey(
  options: Parameters<(typeof client)['email-validate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['email-validate', '/email-validate', keyArgs] as const
}

export function getEmailValidateQueryOptions(
  options: Parameters<(typeof client)['email-validate']['get']>[0],
) {
  return {
    queryKey: getEmailValidateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['email-validate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['email-validate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['email-validate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailValidateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['email-validate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailValidateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['email-validate'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEmailVerifyQueryKey(
  options: Parameters<(typeof client)['email-verify']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['email-verify', '/email-verify', keyArgs] as const
}

export function getEmailVerifyQueryOptions(
  options: Parameters<(typeof client)['email-verify']['get']>[0],
) {
  return {
    queryKey: getEmailVerifyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['email-verify'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['email-verify']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['email-verify']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailVerifyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['email-verify']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailVerifyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['email-verify'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGeocodeAddressQueryKey(
  options?: Parameters<(typeof client)['geocode-address']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['geocode-address', '/geocode-address', keyArgs] as const
}

export function getGeocodeAddressQueryOptions(
  options?: Parameters<(typeof client)['geocode-address']['get']>[0],
) {
  return {
    queryKey: getGeocodeAddressQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['geocode-address'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['geocode-address']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['geocode-address']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGeocodeAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['geocode-address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGeocodeAddressQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['geocode-address'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGeocodeReverseQueryKey(
  options: Parameters<(typeof client)['geocode-reverse']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['geocode-reverse', '/geocode-reverse', keyArgs] as const
}

export function getGeocodeReverseQueryOptions(
  options: Parameters<(typeof client)['geocode-reverse']['get']>[0],
) {
  return {
    queryKey: getGeocodeReverseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['geocode-reverse'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['geocode-reverse']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['geocode-reverse']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGeocodeReverseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['geocode-reverse']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGeocodeReverseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['geocode-reverse'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHlrLookupQueryKey(options: Parameters<(typeof client)['hlr-lookup']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hlr-lookup', '/hlr-lookup', keyArgs] as const
}

export function getHlrLookupQueryOptions(
  options: Parameters<(typeof client)['hlr-lookup']['get']>[0],
) {
  return {
    queryKey: getHlrLookupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['hlr-lookup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['hlr-lookup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['hlr-lookup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHlrLookupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['hlr-lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHlrLookupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['hlr-lookup'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHostReputationQueryKey(
  options: Parameters<(typeof client)['host-reputation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['host-reputation', '/host-reputation', keyArgs] as const
}

export function getHostReputationQueryOptions(
  options: Parameters<(typeof client)['host-reputation']['get']>[0],
) {
  return {
    queryKey: getHostReputationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['host-reputation'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['host-reputation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['host-reputation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHostReputationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['host-reputation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHostReputationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['host-reputation'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getIpBlocklistQueryOptions(
  options: Parameters<(typeof client)['ip-blocklist']['get']>[0],
) {
  return {
    queryKey: getIpBlocklistQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['ip-blocklist'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['ip-blocklist']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['ip-blocklist']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpBlocklistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['ip-blocklist']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpBlocklistQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['ip-blocklist'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIpBlocklistDownloadQueryKey(
  options?: Parameters<(typeof client)['ip-blocklist-download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ip-blocklist-download', '/ip-blocklist-download', keyArgs] as const
}

export function getIpBlocklistDownloadQueryOptions(
  options?: Parameters<(typeof client)['ip-blocklist-download']['get']>[0],
) {
  return {
    queryKey: getIpBlocklistDownloadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['ip-blocklist-download'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['ip-blocklist-download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['ip-blocklist-download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpBlocklistDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['ip-blocklist-download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpBlocklistDownloadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['ip-blocklist-download'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIpInfoQueryKey(options: Parameters<(typeof client)['ip-info']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ip-info', '/ip-info', keyArgs] as const
}

export function getIpInfoQueryOptions(options: Parameters<(typeof client)['ip-info']['get']>[0]) {
  return {
    queryKey: getIpInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['ip-info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIpInfo<
  TData = Extract<Awaited<ReturnType<(typeof client)['ip-info']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip-info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<(typeof client)['ip-info']['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<(typeof client)['ip-info']['get']>>, { error: null }>['data'],
          ReturnType<typeof getIpInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['ip-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['ip-info'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIpProbeQueryKey(options: Parameters<(typeof client)['ip-probe']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ip-probe', '/ip-probe', keyArgs] as const
}

export function getIpProbeQueryOptions(options: Parameters<(typeof client)['ip-probe']['get']>[0]) {
  return {
    queryKey: getIpProbeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['ip-probe'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIpProbe<
  TData = Extract<Awaited<ReturnType<(typeof client)['ip-probe']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip-probe']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<(typeof client)['ip-probe']['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<(typeof client)['ip-probe']['get']>>, { error: null }>['data'],
          ReturnType<typeof getIpProbeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['ip-probe']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpProbeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['ip-probe'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getPhoneValidateQueryOptions(
  options: Parameters<(typeof client)['phone-validate']['get']>[0],
) {
  return {
    queryKey: getPhoneValidateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['phone-validate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['phone-validate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['phone-validate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneValidateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['phone-validate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneValidateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['phone-validate'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<(typeof client)['qr-code']['post']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<(typeof client)['qr-code']['post']>[0]
            options?: Parameters<(typeof client)['qr-code']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getUaLookupQueryOptions(
  options: Parameters<(typeof client)['ua-lookup']['get']>[0],
) {
  return {
    queryKey: getUaLookupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['ua-lookup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['ua-lookup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['ua-lookup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUaLookupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['ua-lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUaLookupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['ua-lookup'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUrlInfoQueryKey(options: Parameters<(typeof client)['url-info']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['url-info', '/url-info', keyArgs] as const
}

export function getUrlInfoQueryOptions(options: Parameters<(typeof client)['url-info']['get']>[0]) {
  return {
    queryKey: getUrlInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['url-info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUrlInfo<
  TData = Extract<Awaited<ReturnType<(typeof client)['url-info']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['url-info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<(typeof client)['url-info']['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<(typeof client)['url-info']['get']>>, { error: null }>['data'],
          ReturnType<typeof getUrlInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['url-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUrlInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['url-info'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVerifySecurityCodeQueryKey(
  options: Parameters<(typeof client)['verify-security-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['verify-security-code', '/verify-security-code', keyArgs] as const
}

export function getVerifySecurityCodeQueryOptions(
  options: Parameters<(typeof client)['verify-security-code']['get']>[0],
) {
  return {
    queryKey: getVerifySecurityCodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['verify-security-code'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['verify-security-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['verify-security-code']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVerifySecurityCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['verify-security-code']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVerifySecurityCodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['verify-security-code'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
