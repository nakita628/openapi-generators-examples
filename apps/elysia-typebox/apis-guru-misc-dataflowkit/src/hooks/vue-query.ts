import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function getPostConvertUrlPdfMutationKey() {
  return ['convert', '/convert/url/pdf', 'POST'] as const
}

export function getPostConvertUrlPdfMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.convert.url.pdf.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.convert.url.pdf.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.convert.url.pdf.post>[0]
      options?: Parameters<typeof client.convert.url.pdf.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertUrlPdfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.convert.url.pdf.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConvertUrlPdf<
  TError = Exclude<Awaited<ReturnType<typeof client.convert.url.pdf.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.convert.url.pdf.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.convert.url.pdf.post>[0]
            options?: Parameters<typeof client.convert.url.pdf.post>[1]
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
  const mutationDefaults = getPostConvertUrlPdfMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConvertUrlScreenshotMutationKey() {
  return ['convert', '/convert/url/screenshot', 'POST'] as const
}

export function getPostConvertUrlScreenshotMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.convert.url.screenshot.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.convert.url.screenshot.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.convert.url.screenshot.post>[0]
      options?: Parameters<typeof client.convert.url.screenshot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertUrlScreenshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.convert.url.screenshot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConvertUrlScreenshot<
  TError = Exclude<Awaited<ReturnType<typeof client.convert.url.screenshot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.convert.url.screenshot.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.convert.url.screenshot.post>[0]
            options?: Parameters<typeof client.convert.url.screenshot.post>[1]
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
  const mutationDefaults = getPostConvertUrlScreenshotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFetchMutationKey() {
  return ['fetch', '/fetch', 'POST'] as const
}

export function getPostFetchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fetch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fetch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fetch.post>[0]
      options?: Parameters<typeof client.fetch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFetchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fetch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFetch<
  TError = Exclude<Awaited<ReturnType<typeof client.fetch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fetch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fetch.post>[0]
            options?: Parameters<typeof client.fetch.post>[1]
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
  const mutationDefaults = getPostFetchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostParseMutationKey() {
  return ['parse', '/parse', 'POST'] as const
}

export function getPostParseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.parse.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.parse.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.parse.post>[0]
      options?: Parameters<typeof client.parse.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostParseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.parse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostParse<
  TError = Exclude<Awaited<ReturnType<typeof client.parse.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.parse.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.parse.post>[0]
            options?: Parameters<typeof client.parse.post>[1]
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
  const mutationDefaults = getPostParseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSerpMutationKey() {
  return ['serp', '/serp', 'POST'] as const
}

export function getPostSerpMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.serp.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.serp.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.serp.post>[0]
      options?: Parameters<typeof client.serp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSerpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.serp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSerp<
  TError = Exclude<Awaited<ReturnType<typeof client.serp.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.serp.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.serp.post>[0]
            options?: Parameters<typeof client.serp.post>[1]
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
  const mutationDefaults = getPostSerpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
