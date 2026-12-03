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

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2CustomerPartnerReferralsMutationKey() {
  return ['v2', '/v2/customer/partner-referrals', 'POST'] as const
}

export function getPostV2CustomerPartnerReferralsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.customer)['partner-referrals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.customer)['partner-referrals']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.customer)['partner-referrals']['post']>[0]
      options?: Parameters<(typeof client.v2.customer)['partner-referrals']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomerPartnerReferralsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customer['partner-referrals'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomerPartnerReferrals<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.customer)['partner-referrals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.customer)['partner-referrals']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2.customer)['partner-referrals']['post']>[0]
            options?: Parameters<(typeof client.v2.customer)['partner-referrals']['post']>[1]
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
  const mutationDefaults = getPostV2CustomerPartnerReferralsMutationOptions<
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

export function getV2CustomerPartnerReferralsPartnerReferralIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.customer)['partner-referrals']>[0]>,
) {
  return ['v2', '/v2/customer/partner-referrals/{partner_referral_id}', toValue(params)] as const
}

export function getV2CustomerPartnerReferralsPartnerReferralIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.customer)['partner-referrals']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomerPartnerReferralsPartnerReferralIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.customer['partner-referrals'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomerPartnerReferralsPartnerReferralId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.customer)['partner-referrals']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerPartnerReferralsPartnerReferralIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2CustomerPartnerReferralsPartnerReferralIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.customer['partner-referrals'](toValue(params)).get({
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
