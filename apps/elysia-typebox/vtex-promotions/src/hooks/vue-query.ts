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

export function getApiKey() {
  return ['api'] as const
}

export function getPriceSheetKey() {
  return ['price-sheet'] as const
}

export function getPubKey() {
  return ['pub'] as const
}

export function getPostApiRnbPubNotificationsMutationKey() {
  return ['api', '/api/rnb/pub/notifications', 'POST'] as const
}

export function getPostApiRnbPubNotificationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pub.notifications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pub.notifications.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.rnb.pub.notifications.post>[0]
      options: Parameters<typeof client.api.rnb.pub.notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnbPubNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rnb.pub.notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnbPubNotifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pub.notifications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pub.notifications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.rnb.pub.notifications.post>[0]
            options: Parameters<typeof client.api.rnb.pub.notifications.post>[1]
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
  const mutationDefaults = getPostApiRnbPubNotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiRnbPvtArchiveBenefitsCalculatorConfigurationQueryKey() {
  return ['api', '/api/rnb/pvt/archive/benefits/calculatorConfiguration'] as const
}

export function getApiRnbPvtArchiveBenefitsCalculatorConfigurationQueryOptions(
  options: Parameters<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>[0],
) {
  return {
    queryKey: getApiRnbPvtArchiveBenefitsCalculatorConfigurationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
}

export function useApiRnbPvtArchiveBenefitsCalculatorConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnbPvtArchiveBenefitsCalculatorConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRnbPvtArchiveBenefitsCalculatorConfigurationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get({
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

export function getPostApiRnbPvtArchiveCalculatorConfigurationIdCalculatorConfigurationMutationKey() {
  return [
    'api',
    '/api/rnb/pvt/archive/calculatorConfiguration/{idCalculatorConfiguration}',
    'POST',
  ] as const
}

export function getPostApiRnbPvtArchiveCalculatorConfigurationIdCalculatorConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.rnb.pvt.archive.calculatorConfiguration>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiRnbPvtArchiveCalculatorConfigurationIdCalculatorConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rnb.pvt.archive
        .calculatorConfiguration(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnbPvtArchiveCalculatorConfigurationIdCalculatorConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.rnb.pvt.archive.calculatorConfiguration>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']
            >[1]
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
  const mutationDefaults =
    getPostApiRnbPvtArchiveCalculatorConfigurationIdCalculatorConfigurationMutationOptions<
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

export function getApiRnbPvtArchiveCouponCouponCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.archive.coupon>[0]>,
) {
  return ['api', '/api/rnb/pvt/archive/coupon/{couponCode}', toValue(params)] as const
}

export function getApiRnbPvtArchiveCouponCouponCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.archive.coupon>[0]>,
  options: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRnbPvtArchiveCouponCouponCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rnb.pvt.archive
        .coupon(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiRnbPvtArchiveCouponCouponCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.archive.coupon>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnbPvtArchiveCouponCouponCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRnbPvtArchiveCouponCouponCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rnb.pvt.archive
          .coupon(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiRnbPvtArchiveCouponCouponCodeMutationKey() {
  return ['api', '/api/rnb/pvt/archive/coupon/{couponCode}', 'POST'] as const
}

export function getPostApiRnbPvtArchiveCouponCouponCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.archive.coupon>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnbPvtArchiveCouponCouponCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rnb.pvt.archive
        .coupon(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnbPvtArchiveCouponCouponCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.archive.coupon>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>[1]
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
  const mutationDefaults = getPostApiRnbPvtArchiveCouponCouponCodeMutationOptions<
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

export function getApiRnbPvtArchiveTaxesCalculatorConfigurationQueryKey() {
  return ['api', '/api/rnb/pvt/archive/taxes/calculatorConfiguration'] as const
}

export function getApiRnbPvtArchiveTaxesCalculatorConfigurationQueryOptions(
  options: Parameters<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>[0],
) {
  return {
    queryKey: getApiRnbPvtArchiveTaxesCalculatorConfigurationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiRnbPvtArchiveTaxesCalculatorConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnbPvtArchiveTaxesCalculatorConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRnbPvtArchiveTaxesCalculatorConfigurationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get({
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

export function getApiRnbPvtBenefitsCalculatorconfigurationQueryKey() {
  return ['api', '/api/rnb/pvt/benefits/calculatorconfiguration'] as const
}

export function getApiRnbPvtBenefitsCalculatorconfigurationQueryOptions(
  options: Parameters<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>[0],
) {
  return {
    queryKey: getApiRnbPvtBenefitsCalculatorconfigurationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rnb.pvt.benefits.calculatorconfiguration.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiRnbPvtBenefitsCalculatorconfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnbPvtBenefitsCalculatorconfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRnbPvtBenefitsCalculatorconfigurationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rnb.pvt.benefits.calculatorconfiguration.get({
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

export function getPostApiRnbPvtCalculatorconfigurationMutationKey() {
  return ['api', '/api/rnb/pvt/calculatorconfiguration', 'POST'] as const
}

export function getPostApiRnbPvtCalculatorconfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.rnb.pvt.calculatorconfiguration.post>[0]
      options: Parameters<typeof client.api.rnb.pvt.calculatorconfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnbPvtCalculatorconfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rnb.pvt.calculatorconfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnbPvtCalculatorconfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.rnb.pvt.calculatorconfiguration.post>[0]
            options: Parameters<typeof client.api.rnb.pvt.calculatorconfiguration.post>[1]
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
  const mutationDefaults = getPostApiRnbPvtCalculatorconfigurationMutationOptions<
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

export function getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.calculatorconfiguration>[0]>,
) {
  return [
    'api',
    '/api/rnb/pvt/calculatorconfiguration/{idCalculatorConfiguration}',
    toValue(params),
  ] as const
}

export function getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.calculatorconfiguration>[0]>,
  options: Parameters<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rnb.pvt
        .calculatorconfiguration(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiRnbPvtCalculatorconfigurationIdCalculatorConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.calculatorconfiguration>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rnb.pvt
          .calculatorconfiguration(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiRnbPvtCampaignConfigurationQueryKey() {
  return ['api', '/api/rnb/pvt/campaignConfiguration'] as const
}

export function getApiRnbPvtCampaignConfigurationQueryOptions(
  options: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.get>[0],
) {
  return {
    queryKey: getApiRnbPvtCampaignConfigurationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rnb.pvt.campaignConfiguration.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiRnbPvtCampaignConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnbPvtCampaignConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRnbPvtCampaignConfigurationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rnb.pvt.campaignConfiguration.get({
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

export function getPostApiRnbPvtCampaignConfigurationMutationKey() {
  return ['api', '/api/rnb/pvt/campaignConfiguration', 'POST'] as const
}

export function getPostApiRnbPvtCampaignConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.post>[0]
      options: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnbPvtCampaignConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rnb.pvt.campaignConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnbPvtCampaignConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.post>[0]
            options: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.post>[1]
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
  const mutationDefaults = getPostApiRnbPvtCampaignConfigurationMutationOptions<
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

export function getApiRnbPvtCampaignConfigurationCampaignIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.campaignConfiguration>[0]>,
) {
  return ['api', '/api/rnb/pvt/campaignConfiguration/{campaignId}', toValue(params)] as const
}

export function getApiRnbPvtCampaignConfigurationCampaignIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.campaignConfiguration>[0]>,
  options: Parameters<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRnbPvtCampaignConfigurationCampaignIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rnb.pvt
        .campaignConfiguration(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiRnbPvtCampaignConfigurationCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.campaignConfiguration>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnbPvtCampaignConfigurationCampaignIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRnbPvtCampaignConfigurationCampaignIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rnb.pvt
          .campaignConfiguration(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiRnbPvtCouponQueryKey() {
  return ['api', '/api/rnb/pvt/coupon'] as const
}

export function getApiRnbPvtCouponQueryOptions(
  options: Parameters<typeof client.api.rnb.pvt.coupon.get>[0],
) {
  return {
    queryKey: getApiRnbPvtCouponQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rnb.pvt.coupon.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiRnbPvtCoupon<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnbPvtCouponQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rnb.pvt.coupon.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRnbPvtCouponQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rnb.pvt.coupon.get({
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

export function getPostApiRnbPvtCouponMutationKey() {
  return ['api', '/api/rnb/pvt/coupon', 'POST'] as const
}

export function getPostApiRnbPvtCouponMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.rnb.pvt.coupon.post>[0]
      options: Parameters<typeof client.api.rnb.pvt.coupon.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnbPvtCouponMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rnb.pvt.coupon.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnbPvtCoupon<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.rnb.pvt.coupon.post>[0]
            options: Parameters<typeof client.api.rnb.pvt.coupon.post>[1]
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
  const mutationDefaults = getPostApiRnbPvtCouponMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiRnbPvtCouponIndexMutationKey() {
  return ['api', '/api/rnb/pvt/coupon/', 'POST'] as const
}

export function getPostApiRnbPvtCouponIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.rnb.pvt.coupon.post>[0]
      options: Parameters<typeof client.api.rnb.pvt.coupon.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnbPvtCouponIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rnb.pvt.coupon.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnbPvtCouponIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.rnb.pvt.coupon.post>[0]
            options: Parameters<typeof client.api.rnb.pvt.coupon.post>[1]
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
  const mutationDefaults = getPostApiRnbPvtCouponIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiRnbPvtCouponUsageCouponCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.coupon.usage>[0]>,
) {
  return ['api', '/api/rnb/pvt/coupon/usage/{couponCode}', toValue(params)] as const
}

export function getApiRnbPvtCouponUsageCouponCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.coupon.usage>[0]>,
  options: Parameters<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRnbPvtCouponUsageCouponCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rnb.pvt.coupon
        .usage(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiRnbPvtCouponUsageCouponCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.coupon.usage>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnbPvtCouponUsageCouponCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRnbPvtCouponUsageCouponCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rnb.pvt.coupon
          .usage(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiRnbPvtCouponCouponCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.coupon>[0]>,
) {
  return ['api', '/api/rnb/pvt/coupon/{couponCode}', toValue(params)] as const
}

export function getApiRnbPvtCouponCouponCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.coupon>[0]>,
  options: Parameters<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRnbPvtCouponCouponCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rnb.pvt
        .coupon(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiRnbPvtCouponCouponCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.coupon>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnbPvtCouponCouponCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRnbPvtCouponCouponCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rnb.pvt
          .coupon(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiRnbPvtCouponsMutationKey() {
  return ['api', '/api/rnb/pvt/coupons', 'POST'] as const
}

export function getPostApiRnbPvtCouponsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupons.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.rnb.pvt.coupons.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.rnb.pvt.coupons.post>[0]
      options: Parameters<typeof client.api.rnb.pvt.coupons.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnbPvtCouponsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rnb.pvt.coupons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnbPvtCoupons<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupons.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.coupons.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.rnb.pvt.coupons.post>[0]
            options: Parameters<typeof client.api.rnb.pvt.coupons.post>[1]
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
  const mutationDefaults = getPostApiRnbPvtCouponsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiRnbPvtImportCalculatorConfigurationMutationKey() {
  return ['api', '/api/rnb/pvt/import/calculatorConfiguration', 'POST'] as const
}

export function getPostApiRnbPvtImportCalculatorConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>[0]
      options: Parameters<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnbPvtImportCalculatorConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rnb.pvt.import.calculatorConfiguration.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnbPvtImportCalculatorConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>[0]
            options: Parameters<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>[1]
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
  const mutationDefaults = getPostApiRnbPvtImportCalculatorConfigurationMutationOptions<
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

export function getPutApiRnbPvtImportCalculatorConfigurationPromotionIdMutationKey() {
  return ['api', '/api/rnb/pvt/import/calculatorConfiguration/{promotionId}', 'PUT'] as const
}

export function getPutApiRnbPvtImportCalculatorConfigurationPromotionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.import.calculatorConfiguration>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRnbPvtImportCalculatorConfigurationPromotionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rnb.pvt.import
        .calculatorConfiguration(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiRnbPvtImportCalculatorConfigurationPromotionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.import.calculatorConfiguration>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']
            >[1]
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
  const mutationDefaults = getPutApiRnbPvtImportCalculatorConfigurationPromotionIdMutationOptions<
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

export function getPostApiRnbPvtMultipleCouponsMutationKey() {
  return ['api', '/api/rnb/pvt/multiple-coupons', 'POST'] as const
}

export function getPostApiRnbPvtMultipleCouponsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>[0]
      options: Parameters<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnbPvtMultipleCouponsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rnb.pvt['multiple-coupons'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnbPvtMultipleCoupons<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>[0]
            options: Parameters<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>[1]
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
  const mutationDefaults = getPostApiRnbPvtMultipleCouponsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiRnbPvtTaxesCalculatorconfigurationQueryKey() {
  return ['api', '/api/rnb/pvt/taxes/calculatorconfiguration'] as const
}

export function getApiRnbPvtTaxesCalculatorconfigurationQueryOptions(
  options: Parameters<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>[0],
) {
  return {
    queryKey: getApiRnbPvtTaxesCalculatorconfigurationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rnb.pvt.taxes.calculatorconfiguration.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiRnbPvtTaxesCalculatorconfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnbPvtTaxesCalculatorconfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRnbPvtTaxesCalculatorconfigurationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rnb.pvt.taxes.calculatorconfiguration.get({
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

export function getPostApiRnbPvtUnarchiveCalculatorConfigurationIdCalculatorConfigurationMutationKey() {
  return [
    'api',
    '/api/rnb/pvt/unarchive/calculatorConfiguration/{idCalculatorConfiguration}',
    'POST',
  ] as const
}

export function getPostApiRnbPvtUnarchiveCalculatorConfigurationIdCalculatorConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiRnbPvtUnarchiveCalculatorConfigurationIdCalculatorConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rnb.pvt.unarchive
        .calculatorConfiguration(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnbPvtUnarchiveCalculatorConfigurationIdCalculatorConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']
            >[1]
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
  const mutationDefaults =
    getPostApiRnbPvtUnarchiveCalculatorConfigurationIdCalculatorConfigurationMutationOptions<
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

export function getPostApiRnbPvtUnarchiveCouponCouponCodeMutationKey() {
  return ['api', '/api/rnb/pvt/unarchive/coupon/{couponCode}', 'POST'] as const
}

export function getPostApiRnbPvtUnarchiveCouponCouponCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.unarchive.coupon>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnbPvtUnarchiveCouponCouponCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rnb.pvt.unarchive
        .coupon(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnbPvtUnarchiveCouponCouponCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rnb.pvt.unarchive.coupon>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>[1]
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
  const mutationDefaults = getPostApiRnbPvtUnarchiveCouponCouponCodeMutationOptions<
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

export function getPostPriceSheetMutationKey() {
  return ['price-sheet', '/price-sheet', 'POST'] as const
}

export function getPostPriceSheetMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['price-sheet']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['price-sheet']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['price-sheet']['post']>[0]
      options: Parameters<(typeof client)['price-sheet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPriceSheetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['price-sheet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPriceSheet<
  TError = Exclude<Awaited<ReturnType<(typeof client)['price-sheet']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['price-sheet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['price-sheet']['post']>[0]
            options: Parameters<(typeof client)['price-sheet']['post']>[1]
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
  const mutationDefaults = getPostPriceSheetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPriceSheetAllPagePageSizeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['price-sheet']['all']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['price-sheet']['all']>>[0]>,
  options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'price-sheet',
    '/price-sheet/all/{page}/{pageSize}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getPriceSheetAllPagePageSizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['price-sheet']['all']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['price-sheet']['all']>>[0]>,
  options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getPriceSheetAllPagePageSizeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['price-sheet']
        .all(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePriceSheetAllPagePageSize<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['price-sheet']['all']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['price-sheet']['all']>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPriceSheetAllPagePageSizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPriceSheetAllPagePageSizeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['price-sheet']
          .all(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPriceSheetContextMutationKey() {
  return ['price-sheet', '/price-sheet/context', 'POST'] as const
}

export function getPostPriceSheetContextMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['price-sheet']['context']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['price-sheet']['context']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['price-sheet']['context']['post']>[0]
      options: Parameters<(typeof client)['price-sheet']['context']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPriceSheetContextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['price-sheet'].context.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPriceSheetContext<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['price-sheet']['context']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['price-sheet']['context']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['price-sheet']['context']['post']>[0]
            options: Parameters<(typeof client)['price-sheet']['context']['post']>[1]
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
  const mutationDefaults = getPostPriceSheetContextMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPriceSheetSkuIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['price-sheet']>[0]>,
  options: Parameters<ReturnType<(typeof client)['price-sheet']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['price-sheet', '/price-sheet/{skuId}', toValue(params), keyArgs] as const
}

export function getPriceSheetSkuIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['price-sheet']>[0]>,
  options: Parameters<ReturnType<(typeof client)['price-sheet']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPriceSheetSkuIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['price-sheet'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePriceSheetSkuId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['price-sheet']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPriceSheetSkuIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['price-sheet']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPriceSheetSkuIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['price-sheet'](toValue(params)).get({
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

export function getDeletePriceSheetSkuIdMutationKey() {
  return ['price-sheet', '/price-sheet/{skuId}', 'DELETE'] as const
}

export function getDeletePriceSheetSkuIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['price-sheet']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['price-sheet']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client)['price-sheet']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePriceSheetSkuIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['price-sheet'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePriceSheetSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['price-sheet']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['price-sheet']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client)['price-sheet']>['delete']>[1]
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
  const mutationDefaults = getDeletePriceSheetSkuIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPriceSheetSkuIdTradePolicyQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['price-sheet']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['price-sheet']>>[0]>,
  options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'price-sheet',
    '/price-sheet/{skuId}/{tradePolicy}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getPriceSheetSkuIdTradePolicyQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['price-sheet']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['price-sheet']>>[0]>,
  options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getPriceSheetSkuIdTradePolicyQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['price-sheet'](toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePriceSheetSkuIdTradePolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['price-sheet']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['price-sheet']>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPriceSheetSkuIdTradePolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPriceSheetSkuIdTradePolicyQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['price-sheet'](toValue(params))(toValue(params2)).get({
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

export function getPostPubBundlesMutationKey() {
  return ['pub', '/pub/bundles', 'POST'] as const
}

export function getPostPubBundlesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pub.bundles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pub.bundles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pub.bundles.post>[0]
      options: Parameters<typeof client.pub.bundles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPubBundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pub.bundles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPubBundles<
  TError = Exclude<Awaited<ReturnType<typeof client.pub.bundles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pub.bundles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pub.bundles.post>[0]
            options: Parameters<typeof client.pub.bundles.post>[1]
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
  const mutationDefaults = getPostPubBundlesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
