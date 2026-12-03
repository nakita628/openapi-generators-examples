import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiPdfQueryKey() {
  return ['api', '/api/pdf'] as const
}

export function getApiPdfQueryOptions(options?: Parameters<typeof client.api.pdf.get>[0]) {
  return {
    queryKey: getApiPdfQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pdf.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPdf<
  TData = Extract<Awaited<ReturnType<typeof client.api.pdf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.pdf.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.pdf.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPdfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.pdf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPdfQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pdf.get({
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

export function getPostApiPdfPdfconcatMutationKey() {
  return ['api', '/api/pdf/pdfconcat', 'POST'] as const
}

export function getPostApiPdfPdfconcatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.pdfconcat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pdf.pdfconcat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.pdf.pdfconcat.post>[0]
      options?: Parameters<typeof client.api.pdf.pdfconcat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPdfPdfconcatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pdf.pdfconcat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPdfPdfconcat<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.pdfconcat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.pdf.pdfconcat.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.pdf.pdfconcat.post>[0]
            options?: Parameters<typeof client.api.pdf.pdfconcat.post>[1]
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
  const mutationDefaults = getPostApiPdfPdfconcatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPdfPdftoimageMutationKey() {
  return ['api', '/api/pdf/pdftoimage', 'POST'] as const
}

export function getPostApiPdfPdftoimageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.pdftoimage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pdf.pdftoimage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.pdf.pdftoimage.post>[0]
      options?: Parameters<typeof client.api.pdf.pdftoimage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPdfPdftoimageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pdf.pdftoimage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPdfPdftoimage<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.pdftoimage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.pdf.pdftoimage.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.pdf.pdftoimage.post>[0]
            options?: Parameters<typeof client.api.pdf.pdftoimage.post>[1]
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
  const mutationDefaults = getPostApiPdfPdftoimageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPdfPdfwritestringMutationKey() {
  return ['api', '/api/pdf/pdfwritestring', 'POST'] as const
}

export function getPostApiPdfPdfwritestringMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.pdfwritestring.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.pdf.pdfwritestring.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.pdf.pdfwritestring.post>[0]
      options?: Parameters<typeof client.api.pdf.pdfwritestring.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPdfPdfwritestringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pdf.pdfwritestring.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPdfPdfwritestring<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.pdfwritestring.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.pdf.pdfwritestring.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.pdf.pdfwritestring.post>[0]
            options?: Parameters<typeof client.api.pdf.pdfwritestring.post>[1]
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
  const mutationDefaults = getPostApiPdfPdfwritestringMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPdfWkhtmltopdfMutationKey() {
  return ['api', '/api/pdf/wkhtmltopdf', 'POST'] as const
}

export function getPostApiPdfWkhtmltopdfMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.wkhtmltopdf.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pdf.wkhtmltopdf.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.pdf.wkhtmltopdf.post>[0]
      options?: Parameters<typeof client.api.pdf.wkhtmltopdf.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPdfWkhtmltopdfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pdf.wkhtmltopdf.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPdfWkhtmltopdf<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.wkhtmltopdf.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.pdf.wkhtmltopdf.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.pdf.wkhtmltopdf.post>[0]
            options?: Parameters<typeof client.api.pdf.wkhtmltopdf.post>[1]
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
  const mutationDefaults = getPostApiPdfWkhtmltopdfMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPdfXslfoMutationKey() {
  return ['api', '/api/pdf/xslfo', 'POST'] as const
}

export function getPostApiPdfXslfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.xslfo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pdf.xslfo.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.pdf.xslfo.post>[0]
      options?: Parameters<typeof client.api.pdf.xslfo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPdfXslfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pdf.xslfo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPdfXslfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.xslfo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.pdf.xslfo.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.pdf.xslfo.post>[0]
            options?: Parameters<typeof client.api.pdf.xslfo.post>[1]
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
  const mutationDefaults = getPostApiPdfXslfoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPdfXslfowithtransformMutationKey() {
  return ['api', '/api/pdf/xslfowithtransform', 'POST'] as const
}

export function getPostApiPdfXslfowithtransformMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.pdf.xslfowithtransform.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.pdf.xslfowithtransform.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.pdf.xslfowithtransform.post>[0]
      options?: Parameters<typeof client.api.pdf.xslfowithtransform.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPdfXslfowithtransformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pdf.xslfowithtransform.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPdfXslfowithtransform<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.pdf.xslfowithtransform.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.pdf.xslfowithtransform.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.pdf.xslfowithtransform.post>[0]
            options?: Parameters<typeof client.api.pdf.xslfowithtransform.post>[1]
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
  const mutationDefaults = getPostApiPdfXslfowithtransformMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
