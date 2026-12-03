import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getBarcodeKey() {
  return ['barcode'] as const
}

export function getPostBarcodeDecodeMutationKey() {
  return ['barcode', '/barcode/decode', 'POST'] as const
}

export function getPostBarcodeDecodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.barcode.decode.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.barcode.decode.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.barcode.decode.post>[0]
      options?: Parameters<typeof client.barcode.decode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBarcodeDecodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.barcode.decode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBarcodeDecode<
  TError = Exclude<Awaited<ReturnType<typeof client.barcode.decode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.barcode.decode.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.barcode.decode.post>[0]
            options?: Parameters<typeof client.barcode.decode.post>[1]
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
  const mutationDefaults = getPostBarcodeDecodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBarcodeDecodeTypesQueryKey() {
  return ['barcode', '/barcode/decode/types'] as const
}

export function getBarcodeDecodeTypesQueryOptions(
  options?: Parameters<typeof client.barcode.decode.types.get>[0],
) {
  return {
    queryKey: getBarcodeDecodeTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.barcode.decode.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBarcodeDecodeTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.barcode.decode.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.barcode.decode.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.barcode.decode.types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.barcode.decode.types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBarcodeDecodeTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.barcode.decode.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBarcodeDecodeTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.barcode.decode.types.get({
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

export function getBarcodeEncodeQueryKey(options: Parameters<typeof client.barcode.encode.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['barcode', '/barcode/encode', keyArgs] as const
}

export function getBarcodeEncodeQueryOptions(
  options: Parameters<typeof client.barcode.encode.get>[0],
) {
  return {
    queryKey: getBarcodeEncodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.barcode.encode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBarcodeEncode<
  TData = Extract<Awaited<ReturnType<typeof client.barcode.encode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.barcode.encode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.barcode.encode.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.barcode.encode.get>>, { error: null }>['data'],
          ReturnType<typeof getBarcodeEncodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.barcode.encode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBarcodeEncodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.barcode.encode.get({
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

export function getBarcodeEncodeTypesQueryKey() {
  return ['barcode', '/barcode/encode/types'] as const
}

export function getBarcodeEncodeTypesQueryOptions(
  options?: Parameters<typeof client.barcode.encode.types.get>[0],
) {
  return {
    queryKey: getBarcodeEncodeTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.barcode.encode.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBarcodeEncodeTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.barcode.encode.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.barcode.encode.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.barcode.encode.types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.barcode.encode.types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBarcodeEncodeTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.barcode.encode.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBarcodeEncodeTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.barcode.encode.types.get({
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
