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

export function getBaggageKey() {
  return ['baggage'] as const
}

export function getOffersKey() {
  return ['offers'] as const
}

export function getOrdersKey() {
  return ['orders'] as const
}

export function getPreflightKey() {
  return ['preflight'] as const
}

export function getPromotionsKey() {
  return ['promotions'] as const
}

export function getReferencesKey() {
  return ['references'] as const
}

export function getBaggageBaggagetripandcontactSearchIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.baggage.baggagetripandcontact>[0]>,
) {
  return ['baggage', '/baggage/baggagetripandcontact/{searchID}', toValue(params)] as const
}

export function getBaggageBaggagetripandcontactSearchIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.baggage.baggagetripandcontact>[0]>,
  options: Parameters<ReturnType<typeof client.baggage.baggagetripandcontact>['get']>[0],
) {
  return {
    queryKey: computed(() => getBaggageBaggagetripandcontactSearchIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.baggage
        .baggagetripandcontact(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBaggageBaggagetripandcontactSearchID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.baggage.baggagetripandcontact>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.baggage.baggagetripandcontact>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.baggage.baggagetripandcontact>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.baggage.baggagetripandcontact>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.baggage.baggagetripandcontact>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBaggageBaggagetripandcontactSearchIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.baggage.baggagetripandcontact>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBaggageBaggagetripandcontactSearchIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.baggage
          .baggagetripandcontact(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOffersFaresAllfaresQueryKey(
  options: Parameters<typeof client.offers.fares.allfares.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/allfares', keyArgs] as const
}

export function getOffersFaresAllfaresQueryOptions(
  options: Parameters<typeof client.offers.fares.allfares.get>[0],
) {
  return {
    queryKey: getOffersFaresAllfaresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offers.fares.allfares.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOffersFaresAllfares<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.allfares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.allfares.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.allfares.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.allfares.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOffersFaresAllfaresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.allfares.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOffersFaresAllfaresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offers.fares.allfares.get({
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

export function getOffersFaresBestfaresQueryKey(
  options: Parameters<typeof client.offers.fares.bestfares.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/bestfares', keyArgs] as const
}

export function getOffersFaresBestfaresQueryOptions(
  options: Parameters<typeof client.offers.fares.bestfares.get>[0],
) {
  return {
    queryKey: getOffersFaresBestfaresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offers.fares.bestfares.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOffersFaresBestfares<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.bestfares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.bestfares.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.bestfares.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.bestfares.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOffersFaresBestfaresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.bestfares.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOffersFaresBestfaresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offers.fares.bestfares.get({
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

export function getOffersFaresDeeplinkQueryKey(
  options: Parameters<typeof client.offers.fares.deeplink.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/deeplink', keyArgs] as const
}

export function getOffersFaresDeeplinkQueryOptions(
  options: Parameters<typeof client.offers.fares.deeplink.get>[0],
) {
  return {
    queryKey: getOffersFaresDeeplinkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offers.fares.deeplink.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOffersFaresDeeplink<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.deeplink.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.deeplink.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.deeplink.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.deeplink.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOffersFaresDeeplinkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.deeplink.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOffersFaresDeeplinkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offers.fares.deeplink.get({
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

export function getOffersFaresDeeplinkFfpQueryKey(
  options: Parameters<typeof client.offers.fares.deeplink.ffp.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/deeplink/ffp', keyArgs] as const
}

export function getOffersFaresDeeplinkFfpQueryOptions(
  options: Parameters<typeof client.offers.fares.deeplink.ffp.get>[0],
) {
  return {
    queryKey: getOffersFaresDeeplinkFfpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offers.fares.deeplink.ffp.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOffersFaresDeeplinkFfp<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.deeplink.ffp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.deeplink.ffp.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.deeplink.ffp.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.deeplink.ffp.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOffersFaresDeeplinkFfpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.deeplink.ffp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOffersFaresDeeplinkFfpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offers.fares.deeplink.ffp.get({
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

export function getOffersFaresDeeplinkItcoQueryKey(
  options: Parameters<typeof client.offers.fares.deeplink.itco.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/deeplink/itco', keyArgs] as const
}

export function getOffersFaresDeeplinkItcoQueryOptions(
  options: Parameters<typeof client.offers.fares.deeplink.itco.get>[0],
) {
  return {
    queryKey: getOffersFaresDeeplinkItcoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offers.fares.deeplink.itco.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOffersFaresDeeplinkItco<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.deeplink.itco.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.offers.fares.deeplink.itco.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.deeplink.itco.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.deeplink.itco.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOffersFaresDeeplinkItcoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.deeplink.itco.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOffersFaresDeeplinkItcoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offers.fares.deeplink.itco.get({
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

export function getOffersFaresFaresQueryKey(
  options: Parameters<typeof client.offers.fares.fares.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/fares', keyArgs] as const
}

export function getOffersFaresFaresQueryOptions(
  options: Parameters<typeof client.offers.fares.fares.get>[0],
) {
  return {
    queryKey: getOffersFaresFaresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offers.fares.fares.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOffersFaresFares<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.fares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.fares.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.fares.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.fares.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOffersFaresFaresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.fares.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOffersFaresFaresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offers.fares.fares.get({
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

export function getOffersFaresLowestfaresQueryKey(
  options: Parameters<typeof client.offers.fares.lowestfares.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/lowestfares', keyArgs] as const
}

export function getOffersFaresLowestfaresQueryOptions(
  options: Parameters<typeof client.offers.fares.lowestfares.get>[0],
) {
  return {
    queryKey: getOffersFaresLowestfaresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offers.fares.lowestfares.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOffersFaresLowestfares<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.lowestfares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.lowestfares.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.lowestfares.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.lowestfares.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOffersFaresLowestfaresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.lowestfares.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOffersFaresLowestfaresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offers.fares.lowestfares.get({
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

export function getOffersFaresSubscriptionsQueryKey(
  options: Parameters<typeof client.offers.fares.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/subscriptions', keyArgs] as const
}

export function getOffersFaresSubscriptionsQueryOptions(
  options: Parameters<typeof client.offers.fares.subscriptions.get>[0],
) {
  return {
    queryKey: getOffersFaresSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offers.fares.subscriptions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOffersFaresSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.offers.fares.subscriptions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.subscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.subscriptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOffersFaresSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOffersFaresSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offers.fares.subscriptions.get({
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

export function getOffersOndRouteOriginDestinationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offers.ond.route>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offers.ond.route>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'offers',
    '/offers/ond/route/{origin}/{destination}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOffersOndRouteOriginDestinationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offers.ond.route>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offers.ond.route>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>[0],
) {
  return {
    queryKey: computed(() => getOffersOndRouteOriginDestinationQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offers.ond
        .route(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOffersOndRouteOriginDestination<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.offers.ond.route>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offers.ond.route>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOffersOndRouteOriginDestinationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOffersOndRouteOriginDestinationQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offers.ond
          .route(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOffersOndStatusQueryKey(
  options: Parameters<typeof client.offers.ond.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/ond/status', keyArgs] as const
}

export function getOffersOndStatusQueryOptions(
  options: Parameters<typeof client.offers.ond.status.get>[0],
) {
  return {
    queryKey: getOffersOndStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offers.ond.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOffersOndStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.ond.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.ond.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.ond.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.offers.ond.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOffersOndStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.ond.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOffersOndStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offers.ond.status.get({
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

export function getOffersOndTopQueryKey(options: Parameters<typeof client.offers.ond.top.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/ond/top', keyArgs] as const
}

export function getOffersOndTopQueryOptions(
  options: Parameters<typeof client.offers.ond.top.get>[0],
) {
  return {
    queryKey: getOffersOndTopQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offers.ond.top.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOffersOndTop<
  TData = Extract<Awaited<ReturnType<typeof client.offers.ond.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.ond.top.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.offers.ond.top.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.offers.ond.top.get>>, { error: null }>['data'],
          ReturnType<typeof getOffersOndTopQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.ond.top.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOffersOndTopQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offers.ond.top.get({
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

export function getOrdersOrdersOrderIDNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.orders.orders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orders.orders>>[0]>,
) {
  return ['orders', '/orders/orders/{orderID}/{name}', toValue(params), toValue(params2)] as const
}

export function getOrdersOrdersOrderIDNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orders.orders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orders.orders>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.orders.orders>>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrdersOrdersOrderIDNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.orders
        .orders(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrdersOrdersOrderIDName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orders.orders>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orders.orders>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orders.orders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orders.orders>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.orders.orders>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.orders.orders>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrdersOrdersOrderIDNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.orders.orders>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrdersOrdersOrderIDNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.orders
          .orders(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPreflightAutocheckinTicketnumberMutationKey() {
  return ['preflight', '/preflight/autocheckin/{ticketnumber}', 'PUT'] as const
}

export function getPutPreflightAutocheckinTicketnumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preflight.autocheckin>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.preflight.autocheckin>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preflight.autocheckin>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.preflight.autocheckin>['put']>[0]
      options: Parameters<ReturnType<typeof client.preflight.autocheckin>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPreflightAutocheckinTicketnumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.preflight.autocheckin(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPreflightAutocheckinTicketnumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preflight.autocheckin>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preflight.autocheckin>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preflight.autocheckin>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.preflight.autocheckin>['put']>[0]
            options: Parameters<ReturnType<typeof client.preflight.autocheckin>['put']>[1]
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
  const mutationDefaults = getPutPreflightAutocheckinTicketnumberMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPromotionsPriceoffersFlightsOndOriginDestinationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.promotions.priceoffers.flights.ond>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.promotions.priceoffers.flights.ond>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'promotions',
    '/promotions/priceoffers/flights/ond/{origin}/{destination}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getPromotionsPriceoffersFlightsOndOriginDestinationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.promotions.priceoffers.flights.ond>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.promotions.priceoffers.flights.ond>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPromotionsPriceoffersFlightsOndOriginDestinationQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.promotions.priceoffers.flights
        .ond(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePromotionsPriceoffersFlightsOndOriginDestination<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.promotions.priceoffers.flights.ond>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.promotions.priceoffers.flights.ond>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPromotionsPriceoffersFlightsOndOriginDestinationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPromotionsPriceoffersFlightsOndOriginDestinationQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.promotions.priceoffers.flights
          .ond(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReferencesSeatdetailsAircraftCodeCabinCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.references.seatdetails>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.references.seatdetails>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'references',
    '/references/seatdetails/{aircraftCode}/{cabinCode}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getReferencesSeatdetailsAircraftCodeCabinCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.references.seatdetails>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.references.seatdetails>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getReferencesSeatdetailsAircraftCodeCabinCodeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.references
        .seatdetails(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReferencesSeatdetailsAircraftCodeCabinCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.references.seatdetails>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.references.seatdetails>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getReferencesSeatdetailsAircraftCodeCabinCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getReferencesSeatdetailsAircraftCodeCabinCodeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.references
          .seatdetails(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
