import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostBatchQrcode<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.qrcode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.batch.qrcode.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.batch.qrcode.post>[0]
            options?: Parameters<typeof client.batch.qrcode.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBatchQrcodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createImages<
  TData = Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.images.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getImagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.images.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostImages<
  TError = Exclude<Awaited<ReturnType<typeof client.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.images.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.images.post>[0]
            options?: Parameters<typeof client.images.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostImagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImagesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteImagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteImagesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostQrcode<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.qrcode.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.qrcode.post>[0]
            options?: Parameters<typeof client.qrcode.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQrcodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostQrcodeContact<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.contact.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.qrcode.contact.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.qrcode.contact.post>[0]
            options?: Parameters<typeof client.qrcode.contact.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQrcodeContactMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostQrcodeCrypto<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.crypto.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.qrcode.crypto.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.qrcode.crypto.post>[0]
            options?: Parameters<typeof client.qrcode.crypto.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQrcodeCryptoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostQrcodeEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.qrcode.email.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.qrcode.email.post>[0]
            options?: Parameters<typeof client.qrcode.email.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQrcodeEmailMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostQrcodeGeo<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.geo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.qrcode.geo.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.qrcode.geo.post>[0]
            options?: Parameters<typeof client.qrcode.geo.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQrcodeGeoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostQrcodePhone<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.phone.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.qrcode.phone.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.qrcode.phone.post>[0]
            options?: Parameters<typeof client.qrcode.phone.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQrcodePhoneMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostQrcodeSms<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.qrcode.sms.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.qrcode.sms.post>[0]
            options?: Parameters<typeof client.qrcode.sms.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQrcodeSmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostQrcodeText<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.text.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.qrcode.text.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.qrcode.text.post>[0]
            options?: Parameters<typeof client.qrcode.text.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQrcodeTextMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostQrcodeWifi<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.wifi.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.qrcode.wifi.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.qrcode.wifi.post>[0]
            options?: Parameters<typeof client.qrcode.wifi.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQrcodeWifiMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
