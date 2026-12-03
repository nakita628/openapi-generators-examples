import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getAgeusdInfoQueryOptions(options?: Parameters<typeof client.ageusd.info.get>[0]) {
  return {
    queryKey: getAgeusdInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ageusd.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAgeusdInfo<
  TData = Extract<Awaited<ReturnType<typeof client.ageusd.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ageusd.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ageusd.info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ageusd.info.get>>, { error: null }>['data'],
          ReturnType<typeof getAgeusdInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ageusd.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAgeusdInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ageusd.info.get({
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

export function getCancelbabelBoxIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cancelbabel>[0]>,
) {
  return ['cancelbabel', '/cancelbabel/{boxId}', toValue(params)] as const
}

export function getCancelbabelBoxIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cancelbabel>[0]>,
  options?: Parameters<ReturnType<typeof client.cancelbabel>['get']>[0],
) {
  return {
    queryKey: computed(() => getCancelbabelBoxIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cancelbabel(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.cancelbabel>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cancelbabel>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cancelbabel>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCancelbabelBoxIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cancelbabel>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCancelbabelBoxIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cancelbabel(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCreatebabelAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.createbabel>[0]>,
  options: Parameters<ReturnType<typeof client.createbabel>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createbabel', '/createbabel/{address}', toValue(params), keyArgs] as const
}

export function getCreatebabelAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.createbabel>[0]>,
  options: Parameters<ReturnType<typeof client.createbabel>['get']>[0],
) {
  return {
    queryKey: computed(() => getCreatebabelAddressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .createbabel(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.createbabel>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.createbabel>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.createbabel>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCreatebabelAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.createbabel>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCreatebabelAddressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .createbabel(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMosaikBabelfeeIndexQueryKey() {
  return ['mosaik', '/mosaik/babelfee/'] as const
}

export function getMosaikBabelfeeIndexQueryOptions(
  options?: Parameters<typeof client.mosaik.babelfee.get>[0],
) {
  return {
    queryKey: getMosaikBabelfeeIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mosaik.babelfee.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMosaikBabelfeeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>, { error: null }>['data'],
          ReturnType<typeof getMosaikBabelfeeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.babelfee.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMosaikBabelfeeIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mosaik.babelfee.get({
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

export function getMosaikBabelfeeNewofferQueryKey() {
  return ['mosaik', '/mosaik/babelfee/newoffer'] as const
}

export function getMosaikBabelfeeNewofferQueryOptions(
  options?: Parameters<typeof client.mosaik.babelfee.newoffer.get>[0],
) {
  return {
    queryKey: getMosaikBabelfeeNewofferQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mosaik.babelfee.newoffer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMosaikBabelfeeNewofferQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.babelfee.newoffer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMosaikBabelfeeNewofferQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mosaik.babelfee.newoffer.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getMosaikBabelfeeNotificationcheckQueryOptions(
  options?: Parameters<typeof client.mosaik.babelfee.notificationcheck.get>[0],
) {
  return {
    queryKey: getMosaikBabelfeeNotificationcheckQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mosaik.babelfee.notificationcheck.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mosaik.babelfee.notificationcheck.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mosaik.babelfee.notificationcheck.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMosaikBabelfeeNotificationcheckQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getMosaikBabelfeeNotificationcheckQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mosaik.babelfee.notificationcheck.get({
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

export function getMosaikBoxconsolidationIndexQueryKey() {
  return ['mosaik', '/mosaik/boxconsolidation/'] as const
}

export function getMosaikBoxconsolidationIndexQueryOptions(
  options?: Parameters<typeof client.mosaik.boxconsolidation.get>[0],
) {
  return {
    queryKey: getMosaikBoxconsolidationIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mosaik.boxconsolidation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mosaik.boxconsolidation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mosaik.boxconsolidation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMosaikBoxconsolidationIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getMosaikBoxconsolidationIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mosaik.boxconsolidation.get({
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

export function getMosaikBoxconsolidationConsolidateP2pkaddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mosaik.boxconsolidation.consolidate>[0]>,
) {
  return ['mosaik', '/mosaik/boxconsolidation/consolidate/{p2pkaddress}', toValue(params)] as const
}

export function getMosaikBoxconsolidationConsolidateP2pkaddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mosaik.boxconsolidation.consolidate>[0]>,
  options?: Parameters<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>[0],
) {
  return {
    queryKey: computed(() => getMosaikBoxconsolidationConsolidateP2pkaddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mosaik.boxconsolidation
        .consolidate(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.mosaik.boxconsolidation.consolidate>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMosaikBoxconsolidationConsolidateP2pkaddressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMosaikBoxconsolidationConsolidateP2pkaddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mosaik.boxconsolidation
          .consolidate(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMosaikTokenburnQueryKey() {
  return ['mosaik', '/mosaik/tokenburn'] as const
}

export function getMosaikTokenburnQueryOptions(
  options?: Parameters<typeof client.mosaik.tokenburn.get>[0],
) {
  return {
    queryKey: getMosaikTokenburnQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mosaik.tokenburn.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMosaikTokenburn<
  TData = Extract<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>, { error: null }>['data'],
          ReturnType<typeof getMosaikTokenburnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.tokenburn.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMosaikTokenburnQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mosaik.tokenburn.get({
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

export function getMosaikTokenburnGetUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mosaik.tokenburn.get>[0]>,
) {
  return ['mosaik', '/mosaik/tokenburn/get/{uuid}', toValue(params)] as const
}

export function getMosaikTokenburnGetUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mosaik.tokenburn.get>[0]>,
  options?: Parameters<ReturnType<typeof client.mosaik.tokenburn.get>['get']>[0],
) {
  return {
    queryKey: computed(() => getMosaikTokenburnGetUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mosaik.tokenburn
        .get(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.mosaik.tokenburn.get>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mosaik.tokenburn.get>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mosaik.tokenburn.get>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMosaikTokenburnGetUuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMosaikTokenburnGetUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mosaik.tokenburn
          .get(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment.state>[0]>,
) {
  return ['payment', '/payment/state/{requestId}', toValue(params)] as const
}

export function getPaymentStateRequestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.payment.state>[0]>,
  options?: Parameters<ReturnType<typeof client.payment.state>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentStateRequestIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.payment
        .state(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment.state>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment.state>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment.state>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentStateRequestIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPaymentStateRequestIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.payment
          .state(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeersListQueryKey(options?: Parameters<typeof client.peers.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['peers', '/peers/list', keyArgs] as const
}

export function getPeersListQueryOptions(options?: Parameters<typeof client.peers.list.get>[0]) {
  return {
    queryKey: getPeersListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.peers.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePeersList<
  TData = Extract<Awaited<ReturnType<typeof client.peers.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.peers.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.peers.list.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.peers.list.get>>, { error: null }>['data'],
          ReturnType<typeof getPeersListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.peers.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPeersListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.peers.list.get({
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

export function getSigrsvExchangeIndexQueryKey(
  options: Parameters<typeof client.sigrsv.exchange.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sigrsv', '/sigrsv/exchange/', keyArgs] as const
}

export function getSigrsvExchangeIndexQueryOptions(
  options: Parameters<typeof client.sigrsv.exchange.get>[0],
) {
  return {
    queryKey: getSigrsvExchangeIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sigrsv.exchange.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSigrsvExchangeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>, { error: null }>['data'],
          ReturnType<typeof getSigrsvExchangeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sigrsv.exchange.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSigrsvExchangeIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sigrsv.exchange.get({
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

export function getSigrsvExchangeAmountInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sigrsv.exchange>[0]>,
) {
  return ['sigrsv', '/sigrsv/exchange/{amount}/info', toValue(params)] as const
}

export function getSigrsvExchangeAmountInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sigrsv.exchange>[0]>,
  options?: Parameters<ReturnType<typeof client.sigrsv.exchange>['info']['get']>[0],
) {
  return {
    queryKey: computed(() => getSigrsvExchangeAmountInfoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sigrsv
        .exchange(toValue(params))
        .info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sigrsv.exchange>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sigrsv.exchange>['info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sigrsv.exchange>['info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSigrsvExchangeAmountInfoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSigrsvExchangeAmountInfoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sigrsv
          .exchange(toValue(params))
          .info.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSigrsvPriceQueryKey() {
  return ['sigrsv', '/sigrsv/price'] as const
}

export function getSigrsvPriceQueryOptions(
  options?: Parameters<typeof client.sigrsv.price.get>[0],
) {
  return {
    queryKey: getSigrsvPriceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sigrsv.price.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSigrsvPrice<
  TData = Extract<Awaited<ReturnType<typeof client.sigrsv.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigrsv.price.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sigrsv.price.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sigrsv.price.get>>, { error: null }>['data'],
          ReturnType<typeof getSigrsvPriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sigrsv.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSigrsvPriceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sigrsv.price.get({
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

export function getSigusdExchangeIndexQueryKey(
  options: Parameters<typeof client.sigusd.exchange.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sigusd', '/sigusd/exchange/', keyArgs] as const
}

export function getSigusdExchangeIndexQueryOptions(
  options: Parameters<typeof client.sigusd.exchange.get>[0],
) {
  return {
    queryKey: getSigusdExchangeIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sigusd.exchange.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSigusdExchangeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.sigusd.exchange.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigusd.exchange.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sigusd.exchange.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sigusd.exchange.get>>, { error: null }>['data'],
          ReturnType<typeof getSigusdExchangeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sigusd.exchange.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSigusdExchangeIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sigusd.exchange.get({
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

export function getSigusdExchangeAmountInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sigusd.exchange>[0]>,
) {
  return ['sigusd', '/sigusd/exchange/{amount}/info', toValue(params)] as const
}

export function getSigusdExchangeAmountInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sigusd.exchange>[0]>,
  options?: Parameters<ReturnType<typeof client.sigusd.exchange>['info']['get']>[0],
) {
  return {
    queryKey: computed(() => getSigusdExchangeAmountInfoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sigusd
        .exchange(toValue(params))
        .info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sigusd.exchange>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sigusd.exchange>['info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sigusd.exchange>['info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSigusdExchangeAmountInfoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSigusdExchangeAmountInfoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sigusd
          .exchange(toValue(params))
          .info.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSigusdPriceQueryKey() {
  return ['sigusd', '/sigusd/price'] as const
}

export function getSigusdPriceQueryOptions(
  options?: Parameters<typeof client.sigusd.price.get>[0],
) {
  return {
    queryKey: getSigusdPriceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sigusd.price.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSigusdPrice<
  TData = Extract<Awaited<ReturnType<typeof client.sigusd.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigusd.price.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sigusd.price.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sigusd.price.get>>, { error: null }>['data'],
          ReturnType<typeof getSigusdPriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sigusd.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSigusdPriceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sigusd.price.get({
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

export function getTokensCheckTokenIdTokenNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens.check>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens.check>>[0]>,
) {
  return [
    'tokens',
    '/tokens/check/{tokenId}/{tokenName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTokensCheckTokenIdTokenNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens.check>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens.check>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tokens.check>>['get']>[0],
) {
  return {
    queryKey: computed(() => getTokensCheckTokenIdTokenNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tokens
        .check(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens.check>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens.check>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.check>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.check>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensCheckTokenIdTokenNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTokensCheckTokenIdTokenNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tokens
          .check(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTokensListBlockedQueryKey() {
  return ['tokens', '/tokens/listBlocked'] as const
}

export function getTokensListBlockedQueryOptions(
  options?: Parameters<typeof client.tokens.listBlocked.get>[0],
) {
  return {
    queryKey: getTokensListBlockedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tokens.listBlocked.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.tokens.listBlocked.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.tokens.listBlocked.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensListBlockedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tokens.listBlocked.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTokensListBlockedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tokens.listBlocked.get({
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

export function getTokensListGenuineQueryKey() {
  return ['tokens', '/tokens/listGenuine'] as const
}

export function getTokensListGenuineQueryOptions(
  options?: Parameters<typeof client.tokens.listGenuine.get>[0],
) {
  return {
    queryKey: getTokensListGenuineQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tokens.listGenuine.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.tokens.listGenuine.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.tokens.listGenuine.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensListGenuineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tokens.listGenuine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTokensListGenuineQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tokens.listGenuine.get({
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

export function getTokensPricesAllQueryKey() {
  return ['tokens', '/tokens/prices/all'] as const
}

export function getTokensPricesAllQueryOptions(
  options?: Parameters<typeof client.tokens.prices.all.get>[0],
) {
  return {
    queryKey: getTokensPricesAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tokens.prices.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.tokens.prices.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.tokens.prices.all.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensPricesAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tokens.prices.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTokensPricesAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tokens.prices.all.get({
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

export function getTokensPricesTokenIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens.prices>[0]>,
) {
  return ['tokens', '/tokens/prices/{tokenId}', toValue(params)] as const
}

export function getTokensPricesTokenIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens.prices>[0]>,
  options?: Parameters<ReturnType<typeof client.tokens.prices>['get']>[0],
) {
  return {
    queryKey: computed(() => getTokensPricesTokenIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tokens
        .prices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens.prices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tokens.prices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tokens.prices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensPricesTokenIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTokensPricesTokenIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tokens
          .prices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
