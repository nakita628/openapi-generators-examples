import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostMarketingEmailCampaigns202609SingleSend<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMarketingEmailCampaigns202609SingleSendMutationOptions<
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
