import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGetOnboardingUrlKey() {
  return ['getOnboardingUrl'] as const
}

export function getGetPciQuestionnaireUrlKey() {
  return ['getPciQuestionnaireUrl'] as const
}

export function getPostGetOnboardingUrlKey() {
  return ['getOnboardingUrl', '/getOnboardingUrl', 'POST'] as const
}

export function usePostGetOnboardingUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.getOnboardingUrl.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getOnboardingUrl.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getOnboardingUrl.post>[0]
      options?: Parameters<typeof client.getOnboardingUrl.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetOnboardingUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getOnboardingUrl.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getOnboardingUrl.post>[0]
        options?: Parameters<typeof client.getOnboardingUrl.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getOnboardingUrl.post>[0]
            options?: Parameters<typeof client.getOnboardingUrl.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getOnboardingUrl.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetPciQuestionnaireUrlKey() {
  return ['getPciQuestionnaireUrl', '/getPciQuestionnaireUrl', 'POST'] as const
}

export function usePostGetPciQuestionnaireUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.getPciQuestionnaireUrl.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.getPciQuestionnaireUrl.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getPciQuestionnaireUrl.post>[0]
      options?: Parameters<typeof client.getPciQuestionnaireUrl.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetPciQuestionnaireUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getPciQuestionnaireUrl.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getPciQuestionnaireUrl.post>[0]
        options?: Parameters<typeof client.getPciQuestionnaireUrl.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getPciQuestionnaireUrl.post>[0]
            options?: Parameters<typeof client.getPciQuestionnaireUrl.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getPciQuestionnaireUrl.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
