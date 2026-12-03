import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostApiRnbPubNotificationsKey() {
  return ['api', '/api/rnb/pub/notifications', 'POST'] as const
}

export function usePostApiRnbPubNotifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pub.notifications.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pub.notifications.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.rnb.pub.notifications.post>[0]
      options: Parameters<typeof client.api.rnb.pub.notifications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnbPubNotificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.rnb.pub.notifications.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.rnb.pub.notifications.post>[0]
        options: Parameters<typeof client.api.rnb.pub.notifications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.rnb.pub.notifications.post>[0]
            options: Parameters<typeof client.api.rnb.pub.notifications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rnb.pub.notifications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiRnbPvtArchiveBenefitsCalculatorConfigurationKey() {
  return ['api', '/api/rnb/pvt/archive/benefits/calculatorConfiguration'] as const
}

export function useGetApiRnbPvtArchiveBenefitsCalculatorConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtArchiveBenefitsCalculatorConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnbPvtArchiveBenefitsCalculatorConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtArchiveBenefitsCalculatorConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.rnb.pvt.archive.benefits.calculatorConfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiRnbPvtArchiveCalculatorConfigurationIdCalculatorConfigurationKey() {
  return [
    'api',
    '/api/rnb/pvt/archive/calculatorConfiguration/{idCalculatorConfiguration}',
    'POST',
  ] as const
}

export function usePostApiRnbPvtArchiveCalculatorConfigurationIdCalculatorConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.archive.calculatorConfiguration>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiRnbPvtArchiveCalculatorConfigurationIdCalculatorConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.rnb.pvt.archive.calculatorConfiguration>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rnb.pvt.archive
          .calculatorConfiguration(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiRnbPvtArchiveCouponCouponCodeKey(
  params: Parameters<typeof client.api.rnb.pvt.archive.coupon>[0],
) {
  return ['api', '/api/rnb/pvt/archive/coupon/{couponCode}', params] as const
}

export function useGetApiRnbPvtArchiveCouponCouponCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.archive.coupon>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtArchiveCouponCouponCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rnb.pvt.archive.coupon(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnbPvtArchiveCouponCouponCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.archive.coupon>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtArchiveCouponCouponCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rnb.pvt.archive.coupon(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiRnbPvtArchiveCouponCouponCodeKey() {
  return ['api', '/api/rnb/pvt/archive/coupon/{couponCode}', 'POST'] as const
}

export function usePostApiRnbPvtArchiveCouponCouponCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.archive.coupon>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnbPvtArchiveCouponCouponCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.rnb.pvt.archive.coupon>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rnb.pvt.archive
          .coupon(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiRnbPvtArchiveTaxesCalculatorConfigurationKey() {
  return ['api', '/api/rnb/pvt/archive/taxes/calculatorConfiguration'] as const
}

export function useGetApiRnbPvtArchiveTaxesCalculatorConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtArchiveTaxesCalculatorConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnbPvtArchiveTaxesCalculatorConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtArchiveTaxesCalculatorConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.rnb.pvt.archive.taxes.calculatorConfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiRnbPvtBenefitsCalculatorconfigurationKey() {
  return ['api', '/api/rnb/pvt/benefits/calculatorconfiguration'] as const
}

export function useGetApiRnbPvtBenefitsCalculatorconfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtBenefitsCalculatorconfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.rnb.pvt.benefits.calculatorconfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnbPvtBenefitsCalculatorconfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtBenefitsCalculatorconfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.rnb.pvt.benefits.calculatorconfiguration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.rnb.pvt.benefits.calculatorconfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiRnbPvtCalculatorconfigurationKey() {
  return ['api', '/api/rnb/pvt/calculatorconfiguration', 'POST'] as const
}

export function usePostApiRnbPvtCalculatorconfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.rnb.pvt.calculatorconfiguration.post>[0]
      options: Parameters<typeof client.api.rnb.pvt.calculatorconfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnbPvtCalculatorconfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.rnb.pvt.calculatorconfiguration.post>[0]
        options: Parameters<typeof client.api.rnb.pvt.calculatorconfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.rnb.pvt.calculatorconfiguration.post>[0]
            options: Parameters<typeof client.api.rnb.pvt.calculatorconfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rnb.pvt.calculatorconfiguration.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationKey(
  params: Parameters<typeof client.api.rnb.pvt.calculatorconfiguration>[0],
) {
  return [
    'api',
    '/api/rnb/pvt/calculatorconfiguration/{idCalculatorConfiguration}',
    params,
  ] as const
}

export function useGetApiRnbPvtCalculatorconfigurationIdCalculatorConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.calculatorconfiguration>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rnb.pvt
          .calculatorconfiguration(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnbPvtCalculatorconfigurationIdCalculatorConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.calculatorconfiguration>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.calculatorconfiguration>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rnb.pvt
          .calculatorconfiguration(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiRnbPvtCampaignConfigurationKey() {
  return ['api', '/api/rnb/pvt/campaignConfiguration'] as const
}

export function useGetApiRnbPvtCampaignConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtCampaignConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rnb.pvt.campaignConfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnbPvtCampaignConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtCampaignConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rnb.pvt.campaignConfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiRnbPvtCampaignConfigurationKey() {
  return ['api', '/api/rnb/pvt/campaignConfiguration', 'POST'] as const
}

export function usePostApiRnbPvtCampaignConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.post>[0]
      options: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnbPvtCampaignConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.post>[0]
        options: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.post>[0]
            options: Parameters<typeof client.api.rnb.pvt.campaignConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rnb.pvt.campaignConfiguration.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiRnbPvtCampaignConfigurationCampaignIdKey(
  params: Parameters<typeof client.api.rnb.pvt.campaignConfiguration>[0],
) {
  return ['api', '/api/rnb/pvt/campaignConfiguration/{campaignId}', params] as const
}

export function useGetApiRnbPvtCampaignConfigurationCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.campaignConfiguration>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtCampaignConfigurationCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rnb.pvt
          .campaignConfiguration(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnbPvtCampaignConfigurationCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.campaignConfiguration>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtCampaignConfigurationCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.campaignConfiguration>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rnb.pvt
          .campaignConfiguration(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiRnbPvtCouponKey() {
  return ['api', '/api/rnb/pvt/coupon'] as const
}

export function useGetApiRnbPvtCoupon<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rnb.pvt.coupon.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRnbPvtCouponKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rnb.pvt.coupon.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnbPvtCoupon<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rnb.pvt.coupon.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRnbPvtCouponKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rnb.pvt.coupon.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiRnbPvtCouponKey() {
  return ['api', '/api/rnb/pvt/coupon', 'POST'] as const
}

export function usePostApiRnbPvtCoupon<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.rnb.pvt.coupon.post>[0]
      options: Parameters<typeof client.api.rnb.pvt.coupon.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnbPvtCouponKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.rnb.pvt.coupon.post>[0]
        options: Parameters<typeof client.api.rnb.pvt.coupon.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.rnb.pvt.coupon.post>[0]
            options: Parameters<typeof client.api.rnb.pvt.coupon.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rnb.pvt.coupon.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiRnbPvtCouponIndexKey() {
  return ['api', '/api/rnb/pvt/coupon/', 'POST'] as const
}

export function usePostApiRnbPvtCouponIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.rnb.pvt.coupon.post>[0]
      options: Parameters<typeof client.api.rnb.pvt.coupon.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnbPvtCouponIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.rnb.pvt.coupon.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.rnb.pvt.coupon.post>[0]
        options: Parameters<typeof client.api.rnb.pvt.coupon.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.rnb.pvt.coupon.post>[0]
            options: Parameters<typeof client.api.rnb.pvt.coupon.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rnb.pvt.coupon.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiRnbPvtCouponUsageCouponCodeKey(
  params: Parameters<typeof client.api.rnb.pvt.coupon.usage>[0],
) {
  return ['api', '/api/rnb/pvt/coupon/usage/{couponCode}', params] as const
}

export function useGetApiRnbPvtCouponUsageCouponCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.coupon.usage>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtCouponUsageCouponCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rnb.pvt.coupon.usage(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnbPvtCouponUsageCouponCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.coupon.usage>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtCouponUsageCouponCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon.usage>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rnb.pvt.coupon.usage(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiRnbPvtCouponCouponCodeKey(
  params: Parameters<typeof client.api.rnb.pvt.coupon>[0],
) {
  return ['api', '/api/rnb/pvt/coupon/{couponCode}', params] as const
}

export function useGetApiRnbPvtCouponCouponCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.coupon>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtCouponCouponCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rnb.pvt.coupon(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnbPvtCouponCouponCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.coupon>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtCouponCouponCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.coupon>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rnb.pvt.coupon(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiRnbPvtCouponsKey() {
  return ['api', '/api/rnb/pvt/coupons', 'POST'] as const
}

export function usePostApiRnbPvtCoupons<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rnb.pvt.coupons.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.rnb.pvt.coupons.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.rnb.pvt.coupons.post>[0]
      options: Parameters<typeof client.api.rnb.pvt.coupons.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnbPvtCouponsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.rnb.pvt.coupons.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.rnb.pvt.coupons.post>[0]
        options: Parameters<typeof client.api.rnb.pvt.coupons.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.rnb.pvt.coupons.post>[0]
            options: Parameters<typeof client.api.rnb.pvt.coupons.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rnb.pvt.coupons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiRnbPvtImportCalculatorConfigurationKey() {
  return ['api', '/api/rnb/pvt/import/calculatorConfiguration', 'POST'] as const
}

export function usePostApiRnbPvtImportCalculatorConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>[0]
      options: Parameters<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnbPvtImportCalculatorConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>[0]
        options: Parameters<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>[0]
            options: Parameters<typeof client.api.rnb.pvt.import.calculatorConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rnb.pvt.import.calculatorConfiguration.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiRnbPvtImportCalculatorConfigurationPromotionIdKey() {
  return ['api', '/api/rnb/pvt/import/calculatorConfiguration/{promotionId}', 'PUT'] as const
}

export function usePutApiRnbPvtImportCalculatorConfigurationPromotionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.import.calculatorConfiguration>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRnbPvtImportCalculatorConfigurationPromotionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.rnb.pvt.import.calculatorConfiguration>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rnb.pvt.import
          .calculatorConfiguration(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiRnbPvtMultipleCouponsKey() {
  return ['api', '/api/rnb/pvt/multiple-coupons', 'POST'] as const
}

export function usePostApiRnbPvtMultipleCoupons<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>[0]
      options: Parameters<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnbPvtMultipleCouponsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>[0]
        options: Parameters<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>[0]
            options: Parameters<(typeof client.api.rnb.pvt)['multiple-coupons']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rnb.pvt['multiple-coupons'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiRnbPvtTaxesCalculatorconfigurationKey() {
  return ['api', '/api/rnb/pvt/taxes/calculatorconfiguration'] as const
}

export function useGetApiRnbPvtTaxesCalculatorconfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtTaxesCalculatorconfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.rnb.pvt.taxes.calculatorconfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnbPvtTaxesCalculatorconfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnbPvtTaxesCalculatorconfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.rnb.pvt.taxes.calculatorconfiguration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.rnb.pvt.taxes.calculatorconfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiRnbPvtUnarchiveCalculatorConfigurationIdCalculatorConfigurationKey() {
  return [
    'api',
    '/api/rnb/pvt/unarchive/calculatorConfiguration/{idCalculatorConfiguration}',
    'POST',
  ] as const
}

export function usePostApiRnbPvtUnarchiveCalculatorConfigurationIdCalculatorConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiRnbPvtUnarchiveCalculatorConfigurationIdCalculatorConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.rnb.pvt.unarchive.calculatorConfiguration>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rnb.pvt.unarchive
          .calculatorConfiguration(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiRnbPvtUnarchiveCouponCouponCodeKey() {
  return ['api', '/api/rnb/pvt/unarchive/coupon/{couponCode}', 'POST'] as const
}

export function usePostApiRnbPvtUnarchiveCouponCouponCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rnb.pvt.unarchive.coupon>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnbPvtUnarchiveCouponCouponCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.rnb.pvt.unarchive.coupon>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rnb.pvt.unarchive
          .coupon(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPriceSheetKey() {
  return ['price-sheet', '/price-sheet', 'POST'] as const
}

export function usePostPriceSheet<
  TError = Exclude<Awaited<ReturnType<(typeof client)['price-sheet']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['price-sheet']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['price-sheet']['post']>[0]
      options: Parameters<(typeof client)['price-sheet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPriceSheetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['price-sheet']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['price-sheet']['post']>[0]
        options: Parameters<(typeof client)['price-sheet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['price-sheet']['post']>[0]
            options: Parameters<(typeof client)['price-sheet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['price-sheet'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPriceSheetAllPagePageSizeKey(
  params: Parameters<(typeof client)['price-sheet']['all']>[0],
  params2: Parameters<ReturnType<(typeof client)['price-sheet']['all']>>[0],
  options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['price-sheet', '/price-sheet/all/{page}/{pageSize}', params, params2, keyArgs] as const
}

export function useGetPriceSheetAllPagePageSize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['price-sheet']['all']>[0],
  params2: Parameters<ReturnType<(typeof client)['price-sheet']['all']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPriceSheetAllPagePageSizeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['price-sheet'].all(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPriceSheetAllPagePageSize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['price-sheet']['all']>[0],
  params2: Parameters<ReturnType<(typeof client)['price-sheet']['all']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPriceSheetAllPagePageSizeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']['all']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['price-sheet'].all(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPriceSheetContextKey() {
  return ['price-sheet', '/price-sheet/context', 'POST'] as const
}

export function usePostPriceSheetContext<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['price-sheet']['context']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['price-sheet']['context']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['price-sheet']['context']['post']>[0]
      options: Parameters<(typeof client)['price-sheet']['context']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPriceSheetContextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['price-sheet']['context']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['price-sheet']['context']['post']>[0]
        options: Parameters<(typeof client)['price-sheet']['context']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['price-sheet']['context']['post']>[0]
            options: Parameters<(typeof client)['price-sheet']['context']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['price-sheet'].context.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPriceSheetSkuIdKey(
  params: Parameters<(typeof client)['price-sheet']>[0],
  options: Parameters<ReturnType<(typeof client)['price-sheet']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['price-sheet', '/price-sheet/{skuId}', params, keyArgs] as const
}

export function useGetPriceSheetSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['price-sheet']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['price-sheet']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPriceSheetSkuIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['price-sheet'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPriceSheetSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['price-sheet']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['price-sheet']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPriceSheetSkuIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['price-sheet'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePriceSheetSkuIdKey() {
  return ['price-sheet', '/price-sheet/{skuId}', 'DELETE'] as const
}

export function useDeletePriceSheetSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['price-sheet']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['price-sheet']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client)['price-sheet']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePriceSheetSkuIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['price-sheet']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['price-sheet']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client)['price-sheet']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['price-sheet']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client)['price-sheet']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['price-sheet'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPriceSheetSkuIdTradePolicyKey(
  params: Parameters<(typeof client)['price-sheet']>[0],
  params2: Parameters<ReturnType<(typeof client)['price-sheet']>>[0],
  options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['price-sheet', '/price-sheet/{skuId}/{tradePolicy}', params, params2, keyArgs] as const
}

export function useGetPriceSheetSkuIdTradePolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['price-sheet']>[0],
  params2: Parameters<ReturnType<(typeof client)['price-sheet']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPriceSheetSkuIdTradePolicyKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['price-sheet'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPriceSheetSkuIdTradePolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['price-sheet']>[0],
  params2: Parameters<ReturnType<(typeof client)['price-sheet']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPriceSheetSkuIdTradePolicyKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['price-sheet']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['price-sheet'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPubBundlesKey() {
  return ['pub', '/pub/bundles', 'POST'] as const
}

export function usePostPubBundles<
  TError = Exclude<Awaited<ReturnType<typeof client.pub.bundles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.pub.bundles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.pub.bundles.post>[0]
      options: Parameters<typeof client.pub.bundles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPubBundlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.pub.bundles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.pub.bundles.post>[0]
        options: Parameters<typeof client.pub.bundles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.pub.bundles.post>[0]
            options: Parameters<typeof client.pub.bundles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.pub.bundles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
