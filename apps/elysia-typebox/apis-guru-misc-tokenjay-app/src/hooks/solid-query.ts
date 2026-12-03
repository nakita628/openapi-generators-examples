import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createAgeusdInfo<
  TData = Extract<Awaited<ReturnType<typeof client.ageusd.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ageusd.info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ageusd.info.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAgeusdInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ageusd.info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAgeusdInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCancelbabelBoxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cancelbabel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cancelbabel>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cancelbabel>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cancelbabel>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCancelbabelBoxIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cancelbabel>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCancelbabelBoxIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createCreatebabelAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.createbabel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.createbabel>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.createbabel>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.createbabel>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCreatebabelAddressQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.createbabel>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCreatebabelAddressQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMosaikBabelfeeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.mosaik.babelfee.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMosaikBabelfeeIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.babelfee.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMosaikBabelfeeIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMosaikBabelfeeNewoffer<
  TData = Extract<
    Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMosaikBabelfeeNewofferQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.babelfee.newoffer.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMosaikBabelfeeNewofferQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostMosaikBabelfeeNewofferDoit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mosaik.babelfee.newoffer.doit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMosaikBabelfeeNewofferDoitMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostMosaikBabelfeeNewofferNewInput<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.mosaik.babelfee.newoffer)['new-input']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMosaikBabelfeeNewofferNewInputMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMosaikBabelfeeNotificationcheck<
  TData = Extract<
    Awaited<ReturnType<typeof client.mosaik.babelfee.notificationcheck.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mosaik.babelfee.notificationcheck.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.mosaik.babelfee.notificationcheck.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMosaikBabelfeeNotificationcheckQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.babelfee.notificationcheck.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMosaikBabelfeeNotificationcheckQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMosaikBoxconsolidationIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.mosaik.boxconsolidation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.boxconsolidation.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.mosaik.boxconsolidation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMosaikBoxconsolidationIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.boxconsolidation.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMosaikBoxconsolidationIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMosaikBoxconsolidationConsolidateP2pkaddress<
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
  params: () => Parameters<typeof client.mosaik.boxconsolidation.consolidate>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMosaikBoxconsolidationConsolidateP2pkaddressQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mosaik.boxconsolidation.consolidate>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMosaikBoxconsolidationConsolidateP2pkaddressQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMosaikTokenburn<
  TData = Extract<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.mosaik.tokenburn.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMosaikTokenburnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mosaik.tokenburn.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMosaikTokenburnQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMosaikTokenburnGetUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mosaik.tokenburn.get>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mosaik.tokenburn.get>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.mosaik.tokenburn.get>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mosaik.tokenburn.get>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMosaikTokenburnGetUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mosaik.tokenburn.get>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMosaikTokenburnGetUuidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMosaikTokenburnPrepare<
  TError = Exclude<Awaited<ReturnType<typeof client.mosaik.tokenburn.prepare.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMosaikTokenburnPrepareMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostPaymentAddrequest<
  TError = Exclude<Awaited<ReturnType<typeof client.payment.addrequest.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPaymentAddrequestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPaymentStateRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment.state>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment.state>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.payment.state>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment.state>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentStateRequestIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment.state>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentStateRequestIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPeersList<
  TData = Extract<Awaited<ReturnType<typeof client.peers.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.peers.list.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.peers.list.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPeersListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.peers.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeersListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSigrsvExchangeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sigrsv.exchange.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSigrsvExchangeIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sigrsv.exchange.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSigrsvExchangeIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSigrsvExchangeAmountInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sigrsv.exchange>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sigrsv.exchange>['info']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sigrsv.exchange>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sigrsv.exchange>['info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSigrsvExchangeAmountInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sigrsv.exchange>['info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSigrsvExchangeAmountInfoQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSigrsvPrice<
  TData = Extract<Awaited<ReturnType<typeof client.sigrsv.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigrsv.price.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sigrsv.price.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSigrsvPriceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sigrsv.price.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSigrsvPriceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSigusdExchangeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.sigusd.exchange.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigusd.exchange.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sigusd.exchange.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSigusdExchangeIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sigusd.exchange.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSigusdExchangeIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSigusdExchangeAmountInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sigusd.exchange>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sigusd.exchange>['info']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sigusd.exchange>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sigusd.exchange>['info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSigusdExchangeAmountInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sigusd.exchange>['info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSigusdExchangeAmountInfoQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSigusdPrice<
  TData = Extract<Awaited<ReturnType<typeof client.sigusd.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sigusd.price.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sigusd.price.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSigusdPriceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sigusd.price.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSigusdPriceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTokensCheckTokenIdTokenName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.check>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.check>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tokens.check>[0],
  params2: () => Parameters<ReturnType<typeof client.tokens.check>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.check>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTokensCheckTokenIdTokenNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tokens.check>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTokensCheckTokenIdTokenNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createTokensListBlocked<
  TData = Extract<
    Awaited<ReturnType<typeof client.tokens.listBlocked.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.listBlocked.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.tokens.listBlocked.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTokensListBlockedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tokens.listBlocked.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTokensListBlockedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTokensListGenuine<
  TData = Extract<
    Awaited<ReturnType<typeof client.tokens.listGenuine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.listGenuine.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.tokens.listGenuine.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTokensListGenuineQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tokens.listGenuine.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTokensListGenuineQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTokensPricesAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.tokens.prices.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.prices.all.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.tokens.prices.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTokensPricesAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tokens.prices.all.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTokensPricesAllQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTokensPricesTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens.prices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens.prices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tokens.prices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tokens.prices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTokensPricesTokenIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tokens.prices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTokensPricesTokenIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
