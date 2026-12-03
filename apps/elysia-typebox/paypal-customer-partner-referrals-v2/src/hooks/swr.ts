import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2CustomerPartnerReferralsKey() {
  return ['v2', '/v2/customer/partner-referrals', 'POST'] as const
}

export function usePostV2CustomerPartnerReferrals<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.customer)['partner-referrals']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.customer)['partner-referrals']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.customer)['partner-referrals']['post']>[0]
      options?: Parameters<(typeof client.v2.customer)['partner-referrals']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CustomerPartnerReferralsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.customer)['partner-referrals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.customer)['partner-referrals']['post']>[0]
        options?: Parameters<(typeof client.v2.customer)['partner-referrals']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.customer)['partner-referrals']['post']>[0]
            options?: Parameters<(typeof client.v2.customer)['partner-referrals']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.customer['partner-referrals'].post(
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

export function getGetV2CustomerPartnerReferralsPartnerReferralIdKey(
  params: Parameters<(typeof client.v2.customer)['partner-referrals']>[0],
) {
  return ['v2', '/v2/customer/partner-referrals/{partner_referral_id}', params] as const
}

export function useGetV2CustomerPartnerReferralsPartnerReferralId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.customer)['partner-referrals']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerPartnerReferralsPartnerReferralIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.customer['partner-referrals'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerPartnerReferralsPartnerReferralId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.customer)['partner-referrals']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerPartnerReferralsPartnerReferralIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.customer['partner-referrals'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
