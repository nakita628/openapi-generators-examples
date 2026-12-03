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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.barcode.decode.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.barcode.decode.post>[0]
          options?: Parameters<typeof client.barcode.decode.post>[1]
        },
        TOnMutateResult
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

export function getBarcodeDecodeTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.barcode.decode.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.barcode.decode.types.get>>['error'], null>,
>(options?: Parameters<typeof client.barcode.decode.types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.barcode.decode.types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBarcodeDecodeTypesQueryKey>
  >({
    queryKey: getBarcodeDecodeTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.barcode.decode.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.barcode.decode.types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBarcodeDecodeTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.barcode.decode.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBarcodeDecodeTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBarcodeDecodeTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.barcode.decode.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.barcode.decode.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.barcode.decode.types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBarcodeDecodeTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.barcode.decode.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBarcodeDecodeTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBarcodeEncodeQueryKey(options: Parameters<typeof client.barcode.encode.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['barcode', '/barcode/encode', keyArgs] as const
}

export function getBarcodeEncodeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.barcode.encode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.barcode.encode.get>>['error'], null>,
>(options: Parameters<typeof client.barcode.encode.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.barcode.encode.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBarcodeEncodeQueryKey>
  >({
    queryKey: getBarcodeEncodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.barcode.encode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBarcodeEncode<
  TData = Extract<Awaited<ReturnType<typeof client.barcode.encode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.barcode.encode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.barcode.encode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBarcodeEncodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.barcode.encode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBarcodeEncodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBarcodeEncode<
  TData = Extract<Awaited<ReturnType<typeof client.barcode.encode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.barcode.encode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.barcode.encode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBarcodeEncodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.barcode.encode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBarcodeEncodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBarcodeEncodeTypesQueryKey() {
  return ['barcode', '/barcode/encode/types'] as const
}

export function getBarcodeEncodeTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.barcode.encode.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.barcode.encode.types.get>>['error'], null>,
>(options?: Parameters<typeof client.barcode.encode.types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.barcode.encode.types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBarcodeEncodeTypesQueryKey>
  >({
    queryKey: getBarcodeEncodeTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.barcode.encode.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.barcode.encode.types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBarcodeEncodeTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.barcode.encode.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBarcodeEncodeTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBarcodeEncodeTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.barcode.encode.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.barcode.encode.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.barcode.encode.types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBarcodeEncodeTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.barcode.encode.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBarcodeEncodeTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
