import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiMailServicePvtProvidersEmailProviderDkimKey() {
  return ['api', '/api/mail-service/pvt/providers/{EmailProvider}/dkim', 'POST'] as const
}

export function usePostApiMailServicePvtProvidersEmailProviderDkim<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['mail-service']['pvt']['providers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiMailServicePvtProvidersEmailProviderDkimKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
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
              ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['mail-service'].pvt
          .providers(params)
          .dkim.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
