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

export function getBatchKey() {
  return ['batch'] as const
}

export function getImagesKey() {
  return ['images'] as const
}

export function getQrcodeKey() {
  return ['qrcode'] as const
}

export function getPostBatchQrcodeMutationKey() {
  return ['batch', '/batch/qrcode', 'POST'] as const
}

export function getPostBatchQrcodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.qrcode.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.batch.qrcode.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.batch.qrcode.post>[0]
      options?: Parameters<typeof client.batch.qrcode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchQrcodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.batch.qrcode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBatchQrcode<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.qrcode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.batch.qrcode.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.batch.qrcode.post>[0]
          options?: Parameters<typeof client.batch.qrcode.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBatchQrcodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImagesQueryKey() {
  return ['images', '/images'] as const
}

export function getImagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.images.get>>['error'], null>,
>(options?: Parameters<typeof client.images.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImagesQueryKey>
  >({
    queryKey: getImagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.images.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useImages<
  TData = Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.images.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseImages<
  TData = Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.images.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostImagesMutationKey() {
  return ['images', '/images', 'POST'] as const
}

export function getPostImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.images.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.images.post>[0]
      options?: Parameters<typeof client.images.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.images.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImages<
  TError = Exclude<Awaited<ReturnType<typeof client.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.images.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.images.post>[0]
          options?: Parameters<typeof client.images.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImagesIdQueryKey(params: Parameters<typeof client.images>[0]) {
  return ['images', '/images/{id}', params] as const
}

export function getImagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.images>[0],
  options?: Parameters<ReturnType<typeof client.images>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImagesIdQueryKey>
  >({
    queryKey: getImagesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.images>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getImagesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.images>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getImagesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteImagesIdMutationKey() {
  return ['images', '/images/{id}', 'DELETE'] as const
}

export function getDeleteImagesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.images>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.images>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.images>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteImagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.images(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteImagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.images>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.images>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.images>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteImagesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQrcodeMutationKey() {
  return ['qrcode', '/qrcode', 'POST'] as const
}

export function getPostQrcodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.qrcode.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.qrcode.post>[0]
      options?: Parameters<typeof client.qrcode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQrcodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.qrcode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQrcode<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.qrcode.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.qrcode.post>[0]
          options?: Parameters<typeof client.qrcode.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQrcodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQrcodeContactMutationKey() {
  return ['qrcode', '/qrcode/contact', 'POST'] as const
}

export function getPostQrcodeContactMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.contact.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.qrcode.contact.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.qrcode.contact.post>[0]
      options?: Parameters<typeof client.qrcode.contact.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQrcodeContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.qrcode.contact.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQrcodeContact<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.contact.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.qrcode.contact.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.qrcode.contact.post>[0]
          options?: Parameters<typeof client.qrcode.contact.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQrcodeContactMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQrcodeCryptoMutationKey() {
  return ['qrcode', '/qrcode/crypto', 'POST'] as const
}

export function getPostQrcodeCryptoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.crypto.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.qrcode.crypto.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.qrcode.crypto.post>[0]
      options?: Parameters<typeof client.qrcode.crypto.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQrcodeCryptoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.qrcode.crypto.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQrcodeCrypto<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.crypto.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.qrcode.crypto.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.qrcode.crypto.post>[0]
          options?: Parameters<typeof client.qrcode.crypto.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQrcodeCryptoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQrcodeEmailMutationKey() {
  return ['qrcode', '/qrcode/email', 'POST'] as const
}

export function getPostQrcodeEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.qrcode.email.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.qrcode.email.post>[0]
      options?: Parameters<typeof client.qrcode.email.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQrcodeEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.qrcode.email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQrcodeEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.qrcode.email.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.qrcode.email.post>[0]
          options?: Parameters<typeof client.qrcode.email.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQrcodeEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQrcodeGeoMutationKey() {
  return ['qrcode', '/qrcode/geo', 'POST'] as const
}

export function getPostQrcodeGeoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.geo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.qrcode.geo.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.qrcode.geo.post>[0]
      options?: Parameters<typeof client.qrcode.geo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQrcodeGeoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.qrcode.geo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQrcodeGeo<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.geo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.qrcode.geo.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.qrcode.geo.post>[0]
          options?: Parameters<typeof client.qrcode.geo.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQrcodeGeoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQrcodePhoneMutationKey() {
  return ['qrcode', '/qrcode/phone', 'POST'] as const
}

export function getPostQrcodePhoneMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.phone.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.qrcode.phone.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.qrcode.phone.post>[0]
      options?: Parameters<typeof client.qrcode.phone.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQrcodePhoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.qrcode.phone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQrcodePhone<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.phone.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.qrcode.phone.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.qrcode.phone.post>[0]
          options?: Parameters<typeof client.qrcode.phone.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQrcodePhoneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQrcodeSmsMutationKey() {
  return ['qrcode', '/qrcode/sms', 'POST'] as const
}

export function getPostQrcodeSmsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.qrcode.sms.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.qrcode.sms.post>[0]
      options?: Parameters<typeof client.qrcode.sms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQrcodeSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.qrcode.sms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQrcodeSms<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.qrcode.sms.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.qrcode.sms.post>[0]
          options?: Parameters<typeof client.qrcode.sms.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQrcodeSmsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQrcodeTextMutationKey() {
  return ['qrcode', '/qrcode/text', 'POST'] as const
}

export function getPostQrcodeTextMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.text.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.qrcode.text.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.qrcode.text.post>[0]
      options?: Parameters<typeof client.qrcode.text.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQrcodeTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.qrcode.text.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQrcodeText<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.text.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.qrcode.text.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.qrcode.text.post>[0]
          options?: Parameters<typeof client.qrcode.text.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQrcodeTextMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQrcodeWifiMutationKey() {
  return ['qrcode', '/qrcode/wifi', 'POST'] as const
}

export function getPostQrcodeWifiMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.wifi.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.qrcode.wifi.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.qrcode.wifi.post>[0]
      options?: Parameters<typeof client.qrcode.wifi.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQrcodeWifiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.qrcode.wifi.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQrcodeWifi<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.wifi.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.qrcode.wifi.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.qrcode.wifi.post>[0]
          options?: Parameters<typeof client.qrcode.wifi.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQrcodeWifiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
