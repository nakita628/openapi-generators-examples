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

export function getAgeusdKey() {
  return ['ageusd'] as const
}

export function getCancelbabelKey() {
  return ['cancelbabel'] as const
}

export function getCreatebabelKey() {
  return ['createbabel'] as const
}

export function getMosaikKey() {
  return ['mosaik'] as const
}

export function getPaymentKey() {
  return ['payment'] as const
}

export function getPeersKey() {
  return ['peers'] as const
}

export function getSigrsvKey() {
  return ['sigrsv'] as const
}

export function getSigusdKey() {
  return ['sigusd'] as const
}

export function getTokensKey() {
  return ['tokens'] as const
}

export function getAgeusdInfoQueryKey() {
  return ['ageusd', '/ageusd/info'] as const
}

export function getAgeusdInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ageusd.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ageusd.info.get>>['error'], null>,
>(options?: Parameters<typeof client.ageusd.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ageusd.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAgeusdInfoQueryKey>
  >({
    queryKey: getAgeusdInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ageusd.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAgeusdInfo<
  TData = Extract<Awaited<ReturnType<typeof client.ageusd.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ageusd.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ageusd.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAgeusdInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ageusd.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAgeusdInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAgeusdInfo<
  TData = Extract<Awaited<ReturnType<typeof client.ageusd.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ageusd.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ageusd.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAgeusdInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ageusd.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAgeusdInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCancelbabelBoxIdQueryKey(params: Parameters<typeof client.cancelbabel>[0]) {
  return ['cancelbabel', '/cancelbabel/{boxId}', params] as const
}

export function getCancelbabelBoxIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cancelbabel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cancelbabel>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cancelbabel>[0],
  options?: Parameters<ReturnType<typeof client.cancelbabel>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cancelbabel>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCancelbabelBoxIdQueryKey>
  >({
    queryKey: getCancelbabelBoxIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cancelbabel(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCancelbabelBoxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cancelbabel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cancelbabel>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cancelbabel>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cancelbabel>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCancelbabelBoxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cancelbabel>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCancelbabelBoxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCancelbabelBoxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cancelbabel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cancelbabel>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cancelbabel>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cancelbabel>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCancelbabelBoxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cancelbabel>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCancelbabelBoxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCreatebabelAddressQueryKey(
  params: Parameters<typeof client.createbabel>[0],
  options: Parameters<ReturnType<typeof client.createbabel>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createbabel', '/createbabel/{address}', params, keyArgs] as const
}

export function getCreatebabelAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.createbabel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.createbabel>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.createbabel>[0],
  options: Parameters<ReturnType<typeof client.createbabel>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.createbabel>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCreatebabelAddressQueryKey>
  >({
    queryKey: getCreatebabelAddressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .createbabel(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCreatebabelAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.createbabel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.createbabel>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.createbabel>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.createbabel>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreatebabelAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.createbabel>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCreatebabelAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCreatebabelAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.createbabel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.createbabel>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.createbabel>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.createbabel>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreatebabelAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.createbabel>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCreatebabelAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMosaikBabelfeeIndexQueryKey() {
  return ['mosaik', '/mosaik/babelfee/'] as const
}

export function getMosaikBabelfeeIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>['error'], null>,
>(options?: Parameters<typeof client.mosaik.babelfee.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMosaikBabelfeeIndexQueryKey>
  >({
    queryKey: getMosaikBabelfeeIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mosaik.babelfee.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMosaikBabelfeeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMosaikBabelfeeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.babelfee.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMosaikBabelfeeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMosaikBabelfeeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMosaikBabelfeeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.babelfee.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMosaikBabelfeeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMosaikBabelfeeNewofferQueryKey() {
  return ['mosaik', '/mosaik/babelfee/newoffer'] as const
}

export function getMosaikBabelfeeNewofferQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.get>>['error'], null>,
>(options?: Parameters<typeof client.mosaik.babelfee.newoffer.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMosaikBabelfeeNewofferQueryKey>
  >({
    queryKey: getMosaikBabelfeeNewofferQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mosaik.babelfee.newoffer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMosaikBabelfeeNewoffer<
  TData = Extract<
    Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMosaikBabelfeeNewofferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.babelfee.newoffer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMosaikBabelfeeNewofferQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMosaikBabelfeeNewoffer<
  TData = Extract<
    Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMosaikBabelfeeNewofferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.babelfee.newoffer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMosaikBabelfeeNewofferQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMosaikBabelfeeNewofferDoitMutationKey() {
  return ['mosaik', '/mosaik/babelfee/newoffer/doit', 'POST'] as const
}

export function getPostMosaikBabelfeeNewofferDoitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.doit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.doit.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.mosaik.babelfee.newoffer.doit.post>[0]
      options?: Parameters<typeof client.mosaik.babelfee.newoffer.doit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMosaikBabelfeeNewofferDoitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mosaik.babelfee.newoffer.doit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMosaikBabelfeeNewofferDoit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.doit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.doit.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.mosaik.babelfee.newoffer.doit.post>[0]
          options?: Parameters<typeof client.mosaik.babelfee.newoffer.doit.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMosaikBabelfeeNewofferDoitMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMosaikBabelfeeNewofferNewInputMutationKey() {
  return ['mosaik', '/mosaik/babelfee/newoffer/new-input', 'POST'] as const
}

export function getPostMosaikBabelfeeNewofferNewInputMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.mosaik.babelfee.newoffer)['new-input']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.mosaik.babelfee.newoffer)['new-input']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.mosaik.babelfee.newoffer)['new-input']['post']>[0]
      options?: Parameters<(typeof client.mosaik.babelfee.newoffer)['new-input']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMosaikBabelfeeNewofferNewInputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mosaik.babelfee.newoffer['new-input'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMosaikBabelfeeNewofferNewInput<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.mosaik.babelfee.newoffer)['new-input']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.mosaik.babelfee.newoffer)['new-input']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.mosaik.babelfee.newoffer)['new-input']['post']>[0]
          options?: Parameters<(typeof client.mosaik.babelfee.newoffer)['new-input']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMosaikBabelfeeNewofferNewInputMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMosaikBabelfeeNotificationcheckQueryKey() {
  return ['mosaik', '/mosaik/babelfee/notificationcheck'] as const
}

export function getMosaikBabelfeeNotificationcheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mosaik.babelfee.notificationcheck.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mosaik.babelfee.notificationcheck.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.mosaik.babelfee.notificationcheck.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mosaik.babelfee.notificationcheck.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMosaikBabelfeeNotificationcheckQueryKey>
  >({
    queryKey: getMosaikBabelfeeNotificationcheckQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mosaik.babelfee.notificationcheck.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMosaikBabelfeeNotificationcheck<
  TData = Extract<
    Awaited<ReturnType<typeof client.mosaik.babelfee.notificationcheck.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mosaik.babelfee.notificationcheck.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mosaik.babelfee.notificationcheck.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMosaikBabelfeeNotificationcheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.babelfee.notificationcheck.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMosaikBabelfeeNotificationcheckQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMosaikBabelfeeNotificationcheck<
  TData = Extract<
    Awaited<ReturnType<typeof client.mosaik.babelfee.notificationcheck.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mosaik.babelfee.notificationcheck.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mosaik.babelfee.notificationcheck.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMosaikBabelfeeNotificationcheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.babelfee.notificationcheck.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMosaikBabelfeeNotificationcheckQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMosaikBoxconsolidationIndexQueryKey() {
  return ['mosaik', '/mosaik/boxconsolidation/'] as const
}

export function getMosaikBoxconsolidationIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mosaik.boxconsolidation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.boxconsolidation.get>>['error'], null>,
>(options?: Parameters<typeof client.mosaik.boxconsolidation.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mosaik.boxconsolidation.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMosaikBoxconsolidationIndexQueryKey>
  >({
    queryKey: getMosaikBoxconsolidationIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mosaik.boxconsolidation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMosaikBoxconsolidationIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.mosaik.boxconsolidation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.boxconsolidation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mosaik.boxconsolidation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMosaikBoxconsolidationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.boxconsolidation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMosaikBoxconsolidationIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMosaikBoxconsolidationIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.mosaik.boxconsolidation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.boxconsolidation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mosaik.boxconsolidation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMosaikBoxconsolidationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.boxconsolidation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMosaikBoxconsolidationIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMosaikBoxconsolidationConsolidateP2pkaddressQueryKey(
  params: Parameters<typeof client.mosaik.boxconsolidation.consolidate>[0],
) {
  return ['mosaik', '/mosaik/boxconsolidation/consolidate/{p2pkaddress}', params] as const
}

export function getMosaikBoxconsolidationConsolidateP2pkaddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.mosaik.boxconsolidation.consolidate>[0],
  options?: Parameters<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMosaikBoxconsolidationConsolidateP2pkaddressQueryKey>
  >({
    queryKey: getMosaikBoxconsolidationConsolidateP2pkaddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mosaik.boxconsolidation
        .consolidate(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMosaikBoxconsolidationConsolidateP2pkaddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.mosaik.boxconsolidation.consolidate>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMosaikBoxconsolidationConsolidateP2pkaddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMosaikBoxconsolidationConsolidateP2pkaddressQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMosaikBoxconsolidationConsolidateP2pkaddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.mosaik.boxconsolidation.consolidate>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMosaikBoxconsolidationConsolidateP2pkaddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMosaikBoxconsolidationConsolidateP2pkaddressQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMosaikTokenburnQueryKey() {
  return ['mosaik', '/mosaik/tokenburn'] as const
}

export function getMosaikTokenburnQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>['error'], null>,
>(options?: Parameters<typeof client.mosaik.tokenburn.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMosaikTokenburnQueryKey>
  >({
    queryKey: getMosaikTokenburnQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mosaik.tokenburn.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMosaikTokenburn<
  TData = Extract<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMosaikTokenburnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.tokenburn.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMosaikTokenburnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMosaikTokenburn<
  TData = Extract<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMosaikTokenburnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.tokenburn.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMosaikTokenburnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMosaikTokenburnGetUuidQueryKey(
  params: Parameters<typeof client.mosaik.tokenburn.get>[0],
) {
  return ['mosaik', '/mosaik/tokenburn/get/{uuid}', params] as const
}

export function getMosaikTokenburnGetUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mosaik.tokenburn.get>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mosaik.tokenburn.get>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mosaik.tokenburn.get>[0],
  options?: Parameters<ReturnType<typeof client.mosaik.tokenburn.get>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mosaik.tokenburn.get>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMosaikTokenburnGetUuidQueryKey>
  >({
    queryKey: getMosaikTokenburnGetUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mosaik.tokenburn
        .get(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMosaikTokenburnGetUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mosaik.tokenburn.get>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mosaik.tokenburn.get>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mosaik.tokenburn.get>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mosaik.tokenburn.get>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMosaikTokenburnGetUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mosaik.tokenburn.get>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMosaikTokenburnGetUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMosaikTokenburnGetUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mosaik.tokenburn.get>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mosaik.tokenburn.get>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mosaik.tokenburn.get>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mosaik.tokenburn.get>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMosaikTokenburnGetUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mosaik.tokenburn.get>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMosaikTokenburnGetUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMosaikTokenburnPrepareMutationKey() {
  return ['mosaik', '/mosaik/tokenburn/prepare', 'POST'] as const
}

export function getPostMosaikTokenburnPrepareMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.tokenburn.prepare.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.mosaik.tokenburn.prepare.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.mosaik.tokenburn.prepare.post>[0]
      options?: Parameters<typeof client.mosaik.tokenburn.prepare.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMosaikTokenburnPrepareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mosaik.tokenburn.prepare.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMosaikTokenburnPrepare<
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.tokenburn.prepare.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.mosaik.tokenburn.prepare.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.mosaik.tokenburn.prepare.post>[0]
          options?: Parameters<typeof client.mosaik.tokenburn.prepare.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMosaikTokenburnPrepareMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPaymentAddrequestMutationKey() {
  return ['payment', '/payment/addrequest', 'POST'] as const
}

export function getPostPaymentAddrequestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payment.addrequest.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payment.addrequest.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payment.addrequest.post>[0]
      options?: Parameters<typeof client.payment.addrequest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentAddrequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment.addrequest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentAddrequest<
  TError = Exclude<Awaited<ReturnType<typeof client.payment.addrequest.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.payment.addrequest.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.payment.addrequest.post>[0]
          options?: Parameters<typeof client.payment.addrequest.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentAddrequestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentStateRequestIdQueryKey(
  params: Parameters<typeof client.payment.state>[0],
) {
  return ['payment', '/payment/state/{requestId}', params] as const
}

export function getPaymentStateRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment.state>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment.state>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment.state>[0],
  options?: Parameters<ReturnType<typeof client.payment.state>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment.state>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentStateRequestIdQueryKey>
  >({
    queryKey: getPaymentStateRequestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payment
        .state(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentStateRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment.state>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment.state>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment.state>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment.state>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentStateRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment.state>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPaymentStateRequestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePaymentStateRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment.state>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment.state>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment.state>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment.state>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentStateRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment.state>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPaymentStateRequestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPeersListQueryKey(options?: Parameters<typeof client.peers.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['peers', '/peers/list', keyArgs] as const
}

export function getPeersListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.peers.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.peers.list.get>>['error'], null>,
>(options?: Parameters<typeof client.peers.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.peers.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeersListQueryKey>
  >({
    queryKey: getPeersListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.peers.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePeersList<
  TData = Extract<Awaited<ReturnType<typeof client.peers.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.peers.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.peers.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPeersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.peers.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPeersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePeersList<
  TData = Extract<Awaited<ReturnType<typeof client.peers.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.peers.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.peers.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPeersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.peers.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPeersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSigrsvExchangeIndexQueryKey(
  options: Parameters<typeof client.sigrsv.exchange.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sigrsv', '/sigrsv/exchange/', keyArgs] as const
}

export function getSigrsvExchangeIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>['error'], null>,
>(options: Parameters<typeof client.sigrsv.exchange.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSigrsvExchangeIndexQueryKey>
  >({
    queryKey: getSigrsvExchangeIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sigrsv.exchange.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSigrsvExchangeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSigrsvExchangeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sigrsv.exchange.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSigrsvExchangeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSigrsvExchangeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSigrsvExchangeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sigrsv.exchange.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSigrsvExchangeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSigrsvExchangeAmountInfoQueryKey(
  params: Parameters<typeof client.sigrsv.exchange>[0],
) {
  return ['sigrsv', '/sigrsv/exchange/{amount}/info', params] as const
}

export function getSigrsvExchangeAmountInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sigrsv.exchange>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sigrsv.exchange>['info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sigrsv.exchange>[0],
  options?: Parameters<ReturnType<typeof client.sigrsv.exchange>['info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sigrsv.exchange>['info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSigrsvExchangeAmountInfoQueryKey>
  >({
    queryKey: getSigrsvExchangeAmountInfoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sigrsv
        .exchange(params)
        .info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSigrsvExchangeAmountInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sigrsv.exchange>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sigrsv.exchange>['info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sigrsv.exchange>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sigrsv.exchange>['info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSigrsvExchangeAmountInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sigrsv.exchange>['info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSigrsvExchangeAmountInfoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSigrsvExchangeAmountInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sigrsv.exchange>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sigrsv.exchange>['info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sigrsv.exchange>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sigrsv.exchange>['info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSigrsvExchangeAmountInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sigrsv.exchange>['info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSigrsvExchangeAmountInfoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSigrsvPriceQueryKey() {
  return ['sigrsv', '/sigrsv/price'] as const
}

export function getSigrsvPriceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sigrsv.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigrsv.price.get>>['error'], null>,
>(options?: Parameters<typeof client.sigrsv.price.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sigrsv.price.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSigrsvPriceQueryKey>
  >({
    queryKey: getSigrsvPriceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sigrsv.price.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSigrsvPrice<
  TData = Extract<Awaited<ReturnType<typeof client.sigrsv.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigrsv.price.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sigrsv.price.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSigrsvPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sigrsv.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSigrsvPriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSigrsvPrice<
  TData = Extract<Awaited<ReturnType<typeof client.sigrsv.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigrsv.price.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sigrsv.price.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSigrsvPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sigrsv.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSigrsvPriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSigusdExchangeIndexQueryKey(
  options: Parameters<typeof client.sigusd.exchange.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sigusd', '/sigusd/exchange/', keyArgs] as const
}

export function getSigusdExchangeIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sigusd.exchange.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigusd.exchange.get>>['error'], null>,
>(options: Parameters<typeof client.sigusd.exchange.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sigusd.exchange.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSigusdExchangeIndexQueryKey>
  >({
    queryKey: getSigusdExchangeIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sigusd.exchange.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSigusdExchangeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.sigusd.exchange.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigusd.exchange.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sigusd.exchange.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSigusdExchangeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sigusd.exchange.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSigusdExchangeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSigusdExchangeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.sigusd.exchange.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigusd.exchange.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sigusd.exchange.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSigusdExchangeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sigusd.exchange.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSigusdExchangeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSigusdExchangeAmountInfoQueryKey(
  params: Parameters<typeof client.sigusd.exchange>[0],
) {
  return ['sigusd', '/sigusd/exchange/{amount}/info', params] as const
}

export function getSigusdExchangeAmountInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sigusd.exchange>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sigusd.exchange>['info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sigusd.exchange>[0],
  options?: Parameters<ReturnType<typeof client.sigusd.exchange>['info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sigusd.exchange>['info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSigusdExchangeAmountInfoQueryKey>
  >({
    queryKey: getSigusdExchangeAmountInfoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sigusd
        .exchange(params)
        .info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSigusdExchangeAmountInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sigusd.exchange>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sigusd.exchange>['info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sigusd.exchange>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sigusd.exchange>['info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSigusdExchangeAmountInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sigusd.exchange>['info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSigusdExchangeAmountInfoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSigusdExchangeAmountInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sigusd.exchange>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sigusd.exchange>['info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sigusd.exchange>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sigusd.exchange>['info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSigusdExchangeAmountInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sigusd.exchange>['info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSigusdExchangeAmountInfoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSigusdPriceQueryKey() {
  return ['sigusd', '/sigusd/price'] as const
}

export function getSigusdPriceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sigusd.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigusd.price.get>>['error'], null>,
>(options?: Parameters<typeof client.sigusd.price.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sigusd.price.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSigusdPriceQueryKey>
  >({
    queryKey: getSigusdPriceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sigusd.price.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSigusdPrice<
  TData = Extract<Awaited<ReturnType<typeof client.sigusd.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigusd.price.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sigusd.price.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSigusdPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sigusd.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSigusdPriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSigusdPrice<
  TData = Extract<Awaited<ReturnType<typeof client.sigusd.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigusd.price.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sigusd.price.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSigusdPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sigusd.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSigusdPriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTokensCheckTokenIdTokenNameQueryKey(
  params: Parameters<typeof client.tokens.check>[0],
  params2: Parameters<ReturnType<typeof client.tokens.check>>[0],
) {
  return ['tokens', '/tokens/check/{tokenId}/{tokenName}', params, params2] as const
}

export function getTokensCheckTokenIdTokenNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.check>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.check>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens.check>[0],
  params2: Parameters<ReturnType<typeof client.tokens.check>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tokens.check>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.check>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTokensCheckTokenIdTokenNameQueryKey>
  >({
    queryKey: getTokensCheckTokenIdTokenNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tokens
        .check(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTokensCheckTokenIdTokenName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.check>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.check>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens.check>[0],
  params2: Parameters<ReturnType<typeof client.tokens.check>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.check>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensCheckTokenIdTokenNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tokens.check>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTokensCheckTokenIdTokenNameQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTokensCheckTokenIdTokenName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.check>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.check>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens.check>[0],
  params2: Parameters<ReturnType<typeof client.tokens.check>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.check>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensCheckTokenIdTokenNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tokens.check>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTokensCheckTokenIdTokenNameQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTokensListBlockedQueryKey() {
  return ['tokens', '/tokens/listBlocked'] as const
}

export function getTokensListBlockedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tokens.listBlocked.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.listBlocked.get>>['error'], null>,
>(options?: Parameters<typeof client.tokens.listBlocked.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tokens.listBlocked.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTokensListBlockedQueryKey>
  >({
    queryKey: getTokensListBlockedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tokens.listBlocked.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTokensListBlocked<
  TData = Extract<
    Awaited<ReturnType<typeof client.tokens.listBlocked.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.listBlocked.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tokens.listBlocked.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTokensListBlockedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tokens.listBlocked.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTokensListBlockedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTokensListBlocked<
  TData = Extract<
    Awaited<ReturnType<typeof client.tokens.listBlocked.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.listBlocked.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tokens.listBlocked.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTokensListBlockedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tokens.listBlocked.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTokensListBlockedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTokensListGenuineQueryKey() {
  return ['tokens', '/tokens/listGenuine'] as const
}

export function getTokensListGenuineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tokens.listGenuine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.listGenuine.get>>['error'], null>,
>(options?: Parameters<typeof client.tokens.listGenuine.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tokens.listGenuine.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTokensListGenuineQueryKey>
  >({
    queryKey: getTokensListGenuineQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tokens.listGenuine.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTokensListGenuine<
  TData = Extract<
    Awaited<ReturnType<typeof client.tokens.listGenuine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.listGenuine.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tokens.listGenuine.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTokensListGenuineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tokens.listGenuine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTokensListGenuineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTokensListGenuine<
  TData = Extract<
    Awaited<ReturnType<typeof client.tokens.listGenuine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.listGenuine.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tokens.listGenuine.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTokensListGenuineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tokens.listGenuine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTokensListGenuineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTokensPricesAllQueryKey() {
  return ['tokens', '/tokens/prices/all'] as const
}

export function getTokensPricesAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tokens.prices.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.prices.all.get>>['error'], null>,
>(options?: Parameters<typeof client.tokens.prices.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tokens.prices.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTokensPricesAllQueryKey>
  >({
    queryKey: getTokensPricesAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tokens.prices.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTokensPricesAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.tokens.prices.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.prices.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tokens.prices.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTokensPricesAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tokens.prices.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTokensPricesAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTokensPricesAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.tokens.prices.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.prices.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tokens.prices.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTokensPricesAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tokens.prices.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTokensPricesAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTokensPricesTokenIdQueryKey(params: Parameters<typeof client.tokens.prices>[0]) {
  return ['tokens', '/tokens/prices/{tokenId}', params] as const
}

export function getTokensPricesTokenIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens.prices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens.prices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens.prices>[0],
  options?: Parameters<ReturnType<typeof client.tokens.prices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tokens.prices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTokensPricesTokenIdQueryKey>
  >({
    queryKey: getTokensPricesTokenIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tokens
        .prices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTokensPricesTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens.prices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens.prices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens.prices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens.prices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensPricesTokenIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tokens.prices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTokensPricesTokenIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTokensPricesTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens.prices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens.prices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens.prices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens.prices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensPricesTokenIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tokens.prices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTokensPricesTokenIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
