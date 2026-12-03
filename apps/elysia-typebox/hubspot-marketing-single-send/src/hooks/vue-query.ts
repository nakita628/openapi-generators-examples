import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getMarketingKey() {
  return ['marketing'] as const
}

export function getPostMarketingEmailCampaigns202609SingleSendMutationKey() {
  return ['marketing', '/marketing/email-campaigns/2026-09/single-send', 'POST'] as const
}

export function getPostMarketingEmailCampaigns202609SingleSendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingEmailCampaigns202609SingleSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['email-campaigns']['2026-09'][
        'single-send'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingEmailCampaigns202609SingleSend<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']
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
  const mutationDefaults = getPostMarketingEmailCampaigns202609SingleSendMutationOptions<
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
