import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1StatusCallQueryKey(
  options: Parameters<typeof client.api.v1.status.call.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/status/call', keyArgs] as const
}

export function getApiV1StatusCallQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.call.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.status.call.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.status.call.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.status.call.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatusCallQueryKey>
  >({
    queryKey: getApiV1StatusCallQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.status.call.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1StatusCall<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.call.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.status.call.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.status.call.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatusCallQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.status.call.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1StatusCallQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1StatusCall<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.call.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.status.call.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.status.call.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatusCallQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.status.call.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1StatusCallQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1StatusSkuQueryKey(
  options: Parameters<typeof client.api.v1.status.sku.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/status/sku', keyArgs] as const
}

export function getApiV1StatusSkuQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.sku.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.status.sku.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.status.sku.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.status.sku.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatusSkuQueryKey>
  >({
    queryKey: getApiV1StatusSkuQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.status.sku.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1StatusSku<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.sku.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.status.sku.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.status.sku.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatusSkuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.status.sku.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1StatusSkuQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1StatusSku<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.sku.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.status.sku.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.status.sku.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatusSkuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.status.sku.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1StatusSkuQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1VerifyNameQueryKey(
  options: Parameters<typeof client.api.v1.verify.name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/verify/name', keyArgs] as const
}

export function getApiV1VerifyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.verify.name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.verify.name.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.verify.name.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.verify.name.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VerifyNameQueryKey>
  >({
    queryKey: getApiV1VerifyNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.verify.name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VerifyName<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.verify.name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.verify.name.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.verify.name.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VerifyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.verify.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1VerifyNameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VerifyName<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.verify.name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.verify.name.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.verify.name.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VerifyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.verify.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1VerifyNameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1VerifyPhoneQueryKey(
  options: Parameters<typeof client.api.v1.verify.phone.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/verify/phone', keyArgs] as const
}

export function getApiV1VerifyPhoneQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.verify.phone.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.verify.phone.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.verify.phone.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.verify.phone.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VerifyPhoneQueryKey>
  >({
    queryKey: getApiV1VerifyPhoneQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.verify.phone.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VerifyPhone<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.verify.phone.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.verify.phone.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.verify.phone.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VerifyPhoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.verify.phone.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1VerifyPhoneQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VerifyPhone<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.verify.phone.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.verify.phone.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.verify.phone.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VerifyPhoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.verify.phone.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1VerifyPhoneQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1VerifySkuQueryKey(
  options: Parameters<typeof client.api.v1.verify.sku.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/verify/sku', keyArgs] as const
}

export function getApiV1VerifySkuQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.verify.sku.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.verify.sku.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.verify.sku.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.verify.sku.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VerifySkuQueryKey>
  >({
    queryKey: getApiV1VerifySkuQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.verify.sku.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VerifySku<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.verify.sku.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.verify.sku.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.verify.sku.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VerifySkuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.verify.sku.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1VerifySkuQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VerifySku<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.verify.sku.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.verify.sku.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.verify.sku.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VerifySkuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.verify.sku.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1VerifySkuQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
