import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiPdfKey() {
  return ['api', '/api/pdf'] as const
}

export function useGetApiPdf<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pdf.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.pdf.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPdfKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.pdf.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pdf.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPdf<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pdf.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.pdf.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPdfKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.pdf.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pdf.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPdfPdfconcatKey() {
  return ['api', '/api/pdf/pdfconcat', 'POST'] as const
}

export function usePostApiPdfPdfconcat<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.pdfconcat.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pdf.pdfconcat.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.pdf.pdfconcat.post>[0]
      options?: Parameters<typeof client.api.pdf.pdfconcat.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPdfPdfconcatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.pdf.pdfconcat.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.pdf.pdfconcat.post>[0]
        options?: Parameters<typeof client.api.pdf.pdfconcat.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.pdf.pdfconcat.post>[0]
            options?: Parameters<typeof client.api.pdf.pdfconcat.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pdf.pdfconcat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPdfPdftoimageKey() {
  return ['api', '/api/pdf/pdftoimage', 'POST'] as const
}

export function usePostApiPdfPdftoimage<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.pdftoimage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pdf.pdftoimage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.pdf.pdftoimage.post>[0]
      options?: Parameters<typeof client.api.pdf.pdftoimage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPdfPdftoimageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.pdf.pdftoimage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.pdf.pdftoimage.post>[0]
        options?: Parameters<typeof client.api.pdf.pdftoimage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.pdf.pdftoimage.post>[0]
            options?: Parameters<typeof client.api.pdf.pdftoimage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pdf.pdftoimage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPdfPdfwritestringKey() {
  return ['api', '/api/pdf/pdfwritestring', 'POST'] as const
}

export function usePostApiPdfPdfwritestring<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.pdfwritestring.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.pdf.pdfwritestring.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.pdf.pdfwritestring.post>[0]
      options?: Parameters<typeof client.api.pdf.pdfwritestring.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPdfPdfwritestringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.pdf.pdfwritestring.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.pdf.pdfwritestring.post>[0]
        options?: Parameters<typeof client.api.pdf.pdfwritestring.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.pdf.pdfwritestring.post>[0]
            options?: Parameters<typeof client.api.pdf.pdfwritestring.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pdf.pdfwritestring.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPdfWkhtmltopdfKey() {
  return ['api', '/api/pdf/wkhtmltopdf', 'POST'] as const
}

export function usePostApiPdfWkhtmltopdf<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.wkhtmltopdf.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pdf.wkhtmltopdf.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.pdf.wkhtmltopdf.post>[0]
      options?: Parameters<typeof client.api.pdf.wkhtmltopdf.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPdfWkhtmltopdfKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.pdf.wkhtmltopdf.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.pdf.wkhtmltopdf.post>[0]
        options?: Parameters<typeof client.api.pdf.wkhtmltopdf.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.pdf.wkhtmltopdf.post>[0]
            options?: Parameters<typeof client.api.pdf.wkhtmltopdf.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pdf.wkhtmltopdf.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPdfXslfoKey() {
  return ['api', '/api/pdf/xslfo', 'POST'] as const
}

export function usePostApiPdfXslfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pdf.xslfo.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pdf.xslfo.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.pdf.xslfo.post>[0]
      options?: Parameters<typeof client.api.pdf.xslfo.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPdfXslfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.pdf.xslfo.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.pdf.xslfo.post>[0]
        options?: Parameters<typeof client.api.pdf.xslfo.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.pdf.xslfo.post>[0]
            options?: Parameters<typeof client.api.pdf.xslfo.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pdf.xslfo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPdfXslfowithtransformKey() {
  return ['api', '/api/pdf/xslfowithtransform', 'POST'] as const
}

export function usePostApiPdfXslfowithtransform<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.pdf.xslfowithtransform.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.pdf.xslfowithtransform.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.pdf.xslfowithtransform.post>[0]
      options?: Parameters<typeof client.api.pdf.xslfowithtransform.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPdfXslfowithtransformKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.pdf.xslfowithtransform.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.pdf.xslfowithtransform.post>[0]
        options?: Parameters<typeof client.api.pdf.xslfowithtransform.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.pdf.xslfowithtransform.post>[0]
            options?: Parameters<typeof client.api.pdf.xslfowithtransform.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pdf.xslfowithtransform.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
