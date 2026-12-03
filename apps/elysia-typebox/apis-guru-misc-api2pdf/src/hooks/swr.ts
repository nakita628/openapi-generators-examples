import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostChromeHtmlKey() {
  return ['chrome', '/chrome/html', 'POST'] as const
}

export function usePostChromeHtml<
  TError = Exclude<Awaited<ReturnType<typeof client.chrome.html.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.chrome.html.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.chrome.html.post>[0]
      options?: Parameters<typeof client.chrome.html.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChromeHtmlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.chrome.html.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.chrome.html.post>[0]
        options?: Parameters<typeof client.chrome.html.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.chrome.html.post>[0]
            options?: Parameters<typeof client.chrome.html.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.chrome.html.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChromeUrlKey(options: Parameters<typeof client.chrome.url.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chrome', '/chrome/url', keyArgs] as const
}

export function useGetChromeUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.chrome.url.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.chrome.url.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.chrome.url.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChromeUrlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.chrome.url.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chrome.url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChromeUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.chrome.url.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.chrome.url.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.chrome.url.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChromeUrlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.chrome.url.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chrome.url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChromeUrlKey() {
  return ['chrome', '/chrome/url', 'POST'] as const
}

export function usePostChromeUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.chrome.url.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.chrome.url.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.chrome.url.post>[0]
      options?: Parameters<typeof client.chrome.url.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChromeUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.chrome.url.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.chrome.url.post>[0]
        options?: Parameters<typeof client.chrome.url.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.chrome.url.post>[0]
            options?: Parameters<typeof client.chrome.url.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.chrome.url.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLibreofficeConvertKey() {
  return ['libreoffice', '/libreoffice/convert', 'POST'] as const
}

export function usePostLibreofficeConvert<
  TError = Exclude<Awaited<ReturnType<typeof client.libreoffice.convert.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.libreoffice.convert.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.libreoffice.convert.post>[0]
      options?: Parameters<typeof client.libreoffice.convert.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLibreofficeConvertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.libreoffice.convert.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.libreoffice.convert.post>[0]
        options?: Parameters<typeof client.libreoffice.convert.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.libreoffice.convert.post>[0]
            options?: Parameters<typeof client.libreoffice.convert.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.libreoffice.convert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMergeKey() {
  return ['merge', '/merge', 'POST'] as const
}

export function usePostMerge<
  TError = Exclude<Awaited<ReturnType<typeof client.merge.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.merge.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.merge.post>[0]
      options?: Parameters<typeof client.merge.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMergeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.merge.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.merge.post>[0]
        options?: Parameters<typeof client.merge.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.merge.post>[0]
            options?: Parameters<typeof client.merge.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.merge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWkhtmltopdfHtmlKey() {
  return ['wkhtmltopdf', '/wkhtmltopdf/html', 'POST'] as const
}

export function usePostWkhtmltopdfHtml<
  TError = Exclude<Awaited<ReturnType<typeof client.wkhtmltopdf.html.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.html.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wkhtmltopdf.html.post>[0]
      options?: Parameters<typeof client.wkhtmltopdf.html.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWkhtmltopdfHtmlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.html.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wkhtmltopdf.html.post>[0]
        options?: Parameters<typeof client.wkhtmltopdf.html.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wkhtmltopdf.html.post>[0]
            options?: Parameters<typeof client.wkhtmltopdf.html.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wkhtmltopdf.html.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWkhtmltopdfUrlKey(options: Parameters<typeof client.wkhtmltopdf.url.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wkhtmltopdf', '/wkhtmltopdf/url', keyArgs] as const
}

export function useGetWkhtmltopdfUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.wkhtmltopdf.url.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.url.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wkhtmltopdf.url.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWkhtmltopdfUrlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.url.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wkhtmltopdf.url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWkhtmltopdfUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.wkhtmltopdf.url.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.url.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wkhtmltopdf.url.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWkhtmltopdfUrlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.url.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wkhtmltopdf.url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWkhtmltopdfUrlKey() {
  return ['wkhtmltopdf', '/wkhtmltopdf/url', 'POST'] as const
}

export function usePostWkhtmltopdfUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.wkhtmltopdf.url.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.url.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wkhtmltopdf.url.post>[0]
      options?: Parameters<typeof client.wkhtmltopdf.url.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWkhtmltopdfUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wkhtmltopdf.url.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wkhtmltopdf.url.post>[0]
        options?: Parameters<typeof client.wkhtmltopdf.url.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wkhtmltopdf.url.post>[0]
            options?: Parameters<typeof client.wkhtmltopdf.url.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wkhtmltopdf.url.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetZebraKey(options: Parameters<typeof client.zebra.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['zebra', '/zebra', keyArgs] as const
}

export function useGetZebra<
  TError = Exclude<Awaited<ReturnType<typeof client.zebra.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.zebra.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.zebra.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetZebraKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.zebra.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.zebra.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetZebra<
  TError = Exclude<Awaited<ReturnType<typeof client.zebra.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.zebra.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.zebra.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetZebraKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.zebra.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.zebra.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
