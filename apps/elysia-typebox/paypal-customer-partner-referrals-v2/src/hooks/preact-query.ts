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
  params: Parameters<(typeof client.v2.customer)['partner-referrals']>[0],
) {
  return ['v2', '/v2/customer/partner-referrals/{partner_referral_id}', params] as const
}

export function getV2CustomerPartnerReferralsPartnerReferralIdQueryOptions<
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
  params: Parameters<(typeof client.v2.customer)['partner-referrals']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerPartnerReferralsPartnerReferralIdQueryKey>
  >({
    queryKey: getV2CustomerPartnerReferralsPartnerReferralIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.customer['partner-referrals'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.v2.customer)['partner-referrals']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerPartnerReferralsPartnerReferralIdQueryKey>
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
      ...getV2CustomerPartnerReferralsPartnerReferralIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerPartnerReferralsPartnerReferralId<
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
  params: Parameters<(typeof client.v2.customer)['partner-referrals']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerPartnerReferralsPartnerReferralIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.customer)['partner-referrals']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomerPartnerReferralsPartnerReferralIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
