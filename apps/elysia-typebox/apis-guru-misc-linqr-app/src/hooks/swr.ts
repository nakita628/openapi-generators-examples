import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostBatchQrcodeKey() {
  return ['batch', '/batch/qrcode', 'POST'] as const
}

export function usePostBatchQrcode<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.qrcode.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.batch.qrcode.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.batch.qrcode.post>[0]
      options?: Parameters<typeof client.batch.qrcode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBatchQrcodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.batch.qrcode.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.batch.qrcode.post>[0]
        options?: Parameters<typeof client.batch.qrcode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.batch.qrcode.post>[0]
            options?: Parameters<typeof client.batch.qrcode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.batch.qrcode.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetImagesKey() {
  return ['images', '/images'] as const
}

export function useGetImages<
  TError = Exclude<Awaited<ReturnType<typeof client.images.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.images.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetImagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImages<
  TError = Exclude<Awaited<ReturnType<typeof client.images.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.images.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetImagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostImagesKey() {
  return ['images', '/images', 'POST'] as const
}

export function usePostImages<
  TError = Exclude<Awaited<ReturnType<typeof client.images.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.images.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.images.post>[0]
      options?: Parameters<typeof client.images.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.images.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.images.post>[0]
        options?: Parameters<typeof client.images.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.images.post>[0]
            options?: Parameters<typeof client.images.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.images.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetImagesIdKey(params: Parameters<typeof client.images>[0]) {
  return ['images', '/images/{id}', params] as const
}

export function useGetImagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.images>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.images>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetImagesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.images(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.images>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.images>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetImagesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.images(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteImagesIdKey() {
  return ['images', '/images/{id}', 'DELETE'] as const
}

export function useDeleteImagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.images>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.images>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.images>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteImagesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.images>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.images>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.images>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.images>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.images(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQrcodeKey() {
  return ['qrcode', '/qrcode', 'POST'] as const
}

export function usePostQrcode<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.qrcode.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.qrcode.post>[0]
      options?: Parameters<typeof client.qrcode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQrcodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.qrcode.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.qrcode.post>[0]
        options?: Parameters<typeof client.qrcode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.qrcode.post>[0]
            options?: Parameters<typeof client.qrcode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.qrcode.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQrcodeContactKey() {
  return ['qrcode', '/qrcode/contact', 'POST'] as const
}

export function usePostQrcodeContact<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.contact.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.qrcode.contact.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.qrcode.contact.post>[0]
      options?: Parameters<typeof client.qrcode.contact.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQrcodeContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.qrcode.contact.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.qrcode.contact.post>[0]
        options?: Parameters<typeof client.qrcode.contact.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.qrcode.contact.post>[0]
            options?: Parameters<typeof client.qrcode.contact.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.qrcode.contact.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQrcodeCryptoKey() {
  return ['qrcode', '/qrcode/crypto', 'POST'] as const
}

export function usePostQrcodeCrypto<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.crypto.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.qrcode.crypto.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.qrcode.crypto.post>[0]
      options?: Parameters<typeof client.qrcode.crypto.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQrcodeCryptoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.qrcode.crypto.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.qrcode.crypto.post>[0]
        options?: Parameters<typeof client.qrcode.crypto.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.qrcode.crypto.post>[0]
            options?: Parameters<typeof client.qrcode.crypto.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.qrcode.crypto.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQrcodeEmailKey() {
  return ['qrcode', '/qrcode/email', 'POST'] as const
}

export function usePostQrcodeEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.email.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.qrcode.email.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.qrcode.email.post>[0]
      options?: Parameters<typeof client.qrcode.email.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQrcodeEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.qrcode.email.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.qrcode.email.post>[0]
        options?: Parameters<typeof client.qrcode.email.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.qrcode.email.post>[0]
            options?: Parameters<typeof client.qrcode.email.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.qrcode.email.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQrcodeGeoKey() {
  return ['qrcode', '/qrcode/geo', 'POST'] as const
}

export function usePostQrcodeGeo<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.geo.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.qrcode.geo.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.qrcode.geo.post>[0]
      options?: Parameters<typeof client.qrcode.geo.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQrcodeGeoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.qrcode.geo.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.qrcode.geo.post>[0]
        options?: Parameters<typeof client.qrcode.geo.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.qrcode.geo.post>[0]
            options?: Parameters<typeof client.qrcode.geo.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.qrcode.geo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQrcodePhoneKey() {
  return ['qrcode', '/qrcode/phone', 'POST'] as const
}

export function usePostQrcodePhone<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.phone.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.qrcode.phone.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.qrcode.phone.post>[0]
      options?: Parameters<typeof client.qrcode.phone.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQrcodePhoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.qrcode.phone.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.qrcode.phone.post>[0]
        options?: Parameters<typeof client.qrcode.phone.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.qrcode.phone.post>[0]
            options?: Parameters<typeof client.qrcode.phone.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.qrcode.phone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQrcodeSmsKey() {
  return ['qrcode', '/qrcode/sms', 'POST'] as const
}

export function usePostQrcodeSms<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.sms.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.qrcode.sms.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.qrcode.sms.post>[0]
      options?: Parameters<typeof client.qrcode.sms.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQrcodeSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.qrcode.sms.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.qrcode.sms.post>[0]
        options?: Parameters<typeof client.qrcode.sms.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.qrcode.sms.post>[0]
            options?: Parameters<typeof client.qrcode.sms.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.qrcode.sms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQrcodeTextKey() {
  return ['qrcode', '/qrcode/text', 'POST'] as const
}

export function usePostQrcodeText<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.text.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.qrcode.text.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.qrcode.text.post>[0]
      options?: Parameters<typeof client.qrcode.text.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQrcodeTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.qrcode.text.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.qrcode.text.post>[0]
        options?: Parameters<typeof client.qrcode.text.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.qrcode.text.post>[0]
            options?: Parameters<typeof client.qrcode.text.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.qrcode.text.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQrcodeWifiKey() {
  return ['qrcode', '/qrcode/wifi', 'POST'] as const
}

export function usePostQrcodeWifi<
  TError = Exclude<Awaited<ReturnType<typeof client.qrcode.wifi.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.qrcode.wifi.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.qrcode.wifi.post>[0]
      options?: Parameters<typeof client.qrcode.wifi.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQrcodeWifiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.qrcode.wifi.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.qrcode.wifi.post>[0]
        options?: Parameters<typeof client.qrcode.wifi.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.qrcode.wifi.post>[0]
            options?: Parameters<typeof client.qrcode.wifi.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.qrcode.wifi.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
