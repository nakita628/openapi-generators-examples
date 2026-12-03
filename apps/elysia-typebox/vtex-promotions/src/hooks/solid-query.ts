import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostApiRnbPubNotifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pub.notifications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRnbPubNotificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRnbPvtArchiveBenefitsCalculatorConfigurationQueryKey() {
  return ['api', '/api/rnb/pvt/archive/benefits/calculatorConfiguration'] as const
}

export function getApiRnbPvtArchiveBenefitsCalculatorConfigurationQueryOptions<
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
>(options: Parameters<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnbPvtArchiveBenefitsCalculatorConfigurationQueryKey>
  >({
    queryKey: getApiRnbPvtArchiveBenefitsCalculatorConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function createApiRnbPvtArchiveBenefitsCalculatorConfiguration<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRnbPvtArchiveBenefitsCalculatorConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiRnbPvtArchiveBenefitsCalculatorConfigurationQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.rnb.pvt.archive.calculatorConfiguration>[0]) {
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
        .calculatorConfiguration(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiRnbPvtArchiveCalculatorConfigurationIdCalculatorConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rnb.pvt.archive.calculatorConfiguration>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiRnbPvtArchiveCalculatorConfigurationIdCalculatorConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRnbPvtArchiveCouponCouponCodeQueryKey(
  params: Parameters<typeof client.api.rnb.pvt.archive.coupon>[0],
) {
  return ['api', '/api/rnb/pvt/archive/coupon/{couponCode}', params] as const
}

export function getApiRnbPvtArchiveCouponCouponCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.archive.coupon>[0],
  options: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnbPvtArchiveCouponCouponCodeQueryKey>
  >({
    queryKey: getApiRnbPvtArchiveCouponCouponCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rnb.pvt.archive
        .coupon(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiRnbPvtArchiveCouponCouponCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rnb.pvt.archive.coupon>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRnbPvtArchiveCouponCouponCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiRnbPvtArchiveCouponCouponCodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.rnb.pvt.archive.coupon>[0]) {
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
      const { data, error } = await client.api.rnb.pvt.archive.coupon(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiRnbPvtArchiveCouponCouponCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rnb.pvt.archive.coupon>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRnbPvtArchiveCouponCouponCodeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRnbPvtArchiveTaxesCalculatorConfigurationQueryKey() {
  return ['api', '/api/rnb/pvt/archive/taxes/calculatorConfiguration'] as const
}

export function getApiRnbPvtArchiveTaxesCalculatorConfigurationQueryOptions<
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
>(options: Parameters<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnbPvtArchiveTaxesCalculatorConfigurationQueryKey>
  >({
    queryKey: getApiRnbPvtArchiveTaxesCalculatorConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiRnbPvtArchiveTaxesCalculatorConfiguration<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRnbPvtArchiveTaxesCalculatorConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiRnbPvtArchiveTaxesCalculatorConfigurationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiRnbPvtBenefitsCalculatorconfigurationQueryKey() {
  return ['api', '/api/rnb/pvt/benefits/calculatorconfiguration'] as const
}

export function getApiRnbPvtBenefitsCalculatorconfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnbPvtBenefitsCalculatorconfigurationQueryKey>
  >({
    queryKey: getApiRnbPvtBenefitsCalculatorconfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rnb.pvt.benefits.calculatorconfiguration.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiRnbPvtBenefitsCalculatorconfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRnbPvtBenefitsCalculatorconfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiRnbPvtBenefitsCalculatorconfigurationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiRnbPvtCalculatorconfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRnbPvtCalculatorconfigurationMutationOptions<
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

export function getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationQueryKey(
  params: Parameters<typeof client.api.rnb.pvt.calculatorconfiguration>[0],
) {
  return [
    'api',
    '/api/rnb/pvt/calculatorconfiguration/{idCalculatorConfiguration}',
    params,
  ] as const
}

export function getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationQueryOptions<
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
  params: Parameters<typeof client.api.rnb.pvt.calculatorconfiguration>[0],
  options: Parameters<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationQueryKey>
  >({
    queryKey: getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rnb.pvt
        .calculatorconfiguration(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiRnbPvtCalculatorconfigurationIdCalculatorConfiguration<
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
  params: () => Parameters<typeof client.api.rnb.pvt.calculatorconfiguration>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiRnbPvtCampaignConfigurationQueryKey() {
  return ['api', '/api/rnb/pvt/campaignConfiguration'] as const
}

export function getApiRnbPvtCampaignConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnbPvtCampaignConfigurationQueryKey>
  >({
    queryKey: getApiRnbPvtCampaignConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rnb.pvt.campaignConfiguration.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiRnbPvtCampaignConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRnbPvtCampaignConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiRnbPvtCampaignConfigurationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiRnbPvtCampaignConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRnbPvtCampaignConfigurationMutationOptions<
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

export function getApiRnbPvtCampaignConfigurationCampaignIdQueryKey(
  params: Parameters<typeof client.api.rnb.pvt.campaignConfiguration>[0],
) {
  return ['api', '/api/rnb/pvt/campaignConfiguration/{campaignId}', params] as const
}

export function getApiRnbPvtCampaignConfigurationCampaignIdQueryOptions<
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
  params: Parameters<typeof client.api.rnb.pvt.campaignConfiguration>[0],
  options: Parameters<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnbPvtCampaignConfigurationCampaignIdQueryKey>
  >({
    queryKey: getApiRnbPvtCampaignConfigurationCampaignIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rnb.pvt
        .campaignConfiguration(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiRnbPvtCampaignConfigurationCampaignId<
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
  params: () => Parameters<typeof client.api.rnb.pvt.campaignConfiguration>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRnbPvtCampaignConfigurationCampaignIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiRnbPvtCampaignConfigurationCampaignIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiRnbPvtCouponQueryKey() {
  return ['api', '/api/rnb/pvt/coupon'] as const
}

export function getApiRnbPvtCouponQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>['error'], null>,
>(options: Parameters<typeof client.api.rnb.pvt.coupon.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnbPvtCouponQueryKey>
  >({
    queryKey: getApiRnbPvtCouponQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rnb.pvt.coupon.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiRnbPvtCoupon<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRnbPvtCouponQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rnb.pvt.coupon.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiRnbPvtCouponQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiRnbPvtCoupon<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRnbPvtCouponMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiRnbPvtCouponIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRnbPvtCouponIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRnbPvtCouponUsageCouponCodeQueryKey(
  params: Parameters<typeof client.api.rnb.pvt.coupon.usage>[0],
) {
  return ['api', '/api/rnb/pvt/coupon/usage/{couponCode}', params] as const
}

export function getApiRnbPvtCouponUsageCouponCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.coupon.usage>[0],
  options: Parameters<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnbPvtCouponUsageCouponCodeQueryKey>
  >({
    queryKey: getApiRnbPvtCouponUsageCouponCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rnb.pvt.coupon
        .usage(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiRnbPvtCouponUsageCouponCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rnb.pvt.coupon.usage>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRnbPvtCouponUsageCouponCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiRnbPvtCouponUsageCouponCodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiRnbPvtCouponCouponCodeQueryKey(
  params: Parameters<typeof client.api.rnb.pvt.coupon>[0],
) {
  return ['api', '/api/rnb/pvt/coupon/{couponCode}', params] as const
}

export function getApiRnbPvtCouponCouponCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.coupon>[0],
  options: Parameters<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnbPvtCouponCouponCodeQueryKey>
  >({
    queryKey: getApiRnbPvtCouponCouponCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rnb.pvt
        .coupon(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiRnbPvtCouponCouponCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.rnb.pvt.coupon>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRnbPvtCouponCouponCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiRnbPvtCouponCouponCodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiRnbPvtCoupons<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupons.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRnbPvtCouponsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiRnbPvtImportCalculatorConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRnbPvtImportCalculatorConfigurationMutationOptions<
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
>(params: Parameters<typeof client.api.rnb.pvt.import.calculatorConfiguration>[0]) {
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
        .calculatorConfiguration(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiRnbPvtImportCalculatorConfigurationPromotionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rnb.pvt.import.calculatorConfiguration>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiRnbPvtImportCalculatorConfigurationPromotionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiRnbPvtMultipleCoupons<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRnbPvtMultipleCouponsMutationOptions<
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

export function getApiRnbPvtTaxesCalculatorconfigurationQueryKey() {
  return ['api', '/api/rnb/pvt/taxes/calculatorconfiguration'] as const
}

export function getApiRnbPvtTaxesCalculatorconfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnbPvtTaxesCalculatorconfigurationQueryKey>
  >({
    queryKey: getApiRnbPvtTaxesCalculatorconfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rnb.pvt.taxes.calculatorconfiguration.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiRnbPvtTaxesCalculatorconfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRnbPvtTaxesCalculatorconfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiRnbPvtTaxesCalculatorconfigurationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>[0]) {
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
        .calculatorConfiguration(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiRnbPvtUnarchiveCalculatorConfigurationIdCalculatorConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiRnbPvtUnarchiveCalculatorConfigurationIdCalculatorConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.rnb.pvt.unarchive.coupon>[0]) {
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
      const { data, error } = await client.api.rnb.pvt.unarchive.coupon(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiRnbPvtUnarchiveCouponCouponCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rnb.pvt.unarchive.coupon>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRnbPvtUnarchiveCouponCouponCodeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostPriceSheet<
  TError = Exclude<Awaited<ReturnType<(typeof client)['price-sheet']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPriceSheetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPriceSheetAllPagePageSizeQueryKey(
  params: Parameters<(typeof client)['price-sheet']['all']>[0],
  params2: Parameters<ReturnType<(typeof client)['price-sheet']['all']>>[0],
  options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['price-sheet', '/price-sheet/all/{page}/{pageSize}', params, params2, keyArgs] as const
}

export function getPriceSheetAllPagePageSizeQueryOptions<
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
  params: Parameters<(typeof client)['price-sheet']['all']>[0],
  params2: Parameters<ReturnType<(typeof client)['price-sheet']['all']>>[0],
  options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPriceSheetAllPagePageSizeQueryKey>
  >({
    queryKey: getPriceSheetAllPagePageSizeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['price-sheet']
        .all(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPriceSheetAllPagePageSize<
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
  params: () => Parameters<(typeof client)['price-sheet']['all']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['price-sheet']['all']>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPriceSheetAllPagePageSizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPriceSheetAllPagePageSizeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostPriceSheetContext<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['price-sheet']['context']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPriceSheetContextMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPriceSheetSkuIdQueryKey(
  params: Parameters<(typeof client)['price-sheet']>[0],
  options: Parameters<ReturnType<(typeof client)['price-sheet']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['price-sheet', '/price-sheet/{skuId}', params, keyArgs] as const
}

export function getPriceSheetSkuIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['price-sheet']>[0],
  options: Parameters<ReturnType<(typeof client)['price-sheet']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPriceSheetSkuIdQueryKey>
  >({
    queryKey: getPriceSheetSkuIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['price-sheet'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPriceSheetSkuId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['price-sheet']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPriceSheetSkuIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['price-sheet']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPriceSheetSkuIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<(typeof client)['price-sheet']>[0]) {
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
      const { data, error } = await client['price-sheet'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePriceSheetSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['price-sheet']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePriceSheetSkuIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPriceSheetSkuIdTradePolicyQueryKey(
  params: Parameters<(typeof client)['price-sheet']>[0],
  params2: Parameters<ReturnType<(typeof client)['price-sheet']>>[0],
  options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['price-sheet', '/price-sheet/{skuId}/{tradePolicy}', params, params2, keyArgs] as const
}

export function getPriceSheetSkuIdTradePolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['price-sheet']>[0],
  params2: Parameters<ReturnType<(typeof client)['price-sheet']>>[0],
  options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPriceSheetSkuIdTradePolicyQueryKey>
  >({
    queryKey: getPriceSheetSkuIdTradePolicyQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['price-sheet'](params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPriceSheetSkuIdTradePolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['price-sheet']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['price-sheet']>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPriceSheetSkuIdTradePolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPriceSheetSkuIdTradePolicyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostPubBundles<
  TError = Exclude<Awaited<ReturnType<typeof client.pub.bundles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pub.bundles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pub.bundles.post>[0]
            options: Parameters<typeof client.pub.bundles.post>[1]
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
    const mutationDefaults = getPostPubBundlesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
