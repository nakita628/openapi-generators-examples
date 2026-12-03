import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMarketingKey() {
  return ['marketing'] as const
}

export function getPostMarketingEmailCampaigns202609SingleSendKey() {
  return ['marketing', '/marketing/email-campaigns/2026-09/single-send', 'POST'] as const
}

export function usePostMarketingEmailCampaigns202609SingleSend<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingEmailCampaigns202609SingleSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']
        >[0]
        options?: Parameters<
          (typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']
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
              (typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing)['email-campaigns']['2026-09']['single-send']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['email-campaigns']['2026-09'][
          'single-send'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
