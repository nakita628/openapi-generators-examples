import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getConvertKey() {
  return ['convert'] as const
}

export function getFetchKey() {
  return ['fetch'] as const
}

export function getParseKey() {
  return ['parse'] as const
}

export function getSerpKey() {
  return ['serp'] as const
}

export function getPostConvertUrlPdfKey() {
  return ['convert', '/convert/url/pdf', 'POST'] as const
}

export function usePostConvertUrlPdf<
  TError = Exclude<Awaited<ReturnType<typeof client.convert.url.pdf.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.convert.url.pdf.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.convert.url.pdf.post>[0]
      options?: Parameters<typeof client.convert.url.pdf.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertUrlPdfKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.convert.url.pdf.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.convert.url.pdf.post>[0]
        options?: Parameters<typeof client.convert.url.pdf.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.convert.url.pdf.post>[0]
            options?: Parameters<typeof client.convert.url.pdf.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.convert.url.pdf.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConvertUrlScreenshotKey() {
  return ['convert', '/convert/url/screenshot', 'POST'] as const
}

export function usePostConvertUrlScreenshot<
  TError = Exclude<Awaited<ReturnType<typeof client.convert.url.screenshot.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.convert.url.screenshot.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.convert.url.screenshot.post>[0]
      options?: Parameters<typeof client.convert.url.screenshot.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertUrlScreenshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.convert.url.screenshot.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.convert.url.screenshot.post>[0]
        options?: Parameters<typeof client.convert.url.screenshot.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.convert.url.screenshot.post>[0]
            options?: Parameters<typeof client.convert.url.screenshot.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.convert.url.screenshot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFetchKey() {
  return ['fetch', '/fetch', 'POST'] as const
}

export function usePostFetch<
  TError = Exclude<Awaited<ReturnType<typeof client.fetch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fetch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fetch.post>[0]
      options?: Parameters<typeof client.fetch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFetchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fetch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fetch.post>[0]
        options?: Parameters<typeof client.fetch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fetch.post>[0]
            options?: Parameters<typeof client.fetch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.fetch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostParseKey() {
  return ['parse', '/parse', 'POST'] as const
}

export function usePostParse<
  TError = Exclude<Awaited<ReturnType<typeof client.parse.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.parse.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.parse.post>[0]
      options?: Parameters<typeof client.parse.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostParseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.parse.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.parse.post>[0]
        options?: Parameters<typeof client.parse.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.parse.post>[0]
            options?: Parameters<typeof client.parse.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.parse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSerpKey() {
  return ['serp', '/serp', 'POST'] as const
}

export function usePostSerp<
  TError = Exclude<Awaited<ReturnType<typeof client.serp.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.serp.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.serp.post>[0]
      options?: Parameters<typeof client.serp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSerpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.serp.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.serp.post>[0]
        options?: Parameters<typeof client.serp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.serp.post>[0]
            options?: Parameters<typeof client.serp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.serp.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
