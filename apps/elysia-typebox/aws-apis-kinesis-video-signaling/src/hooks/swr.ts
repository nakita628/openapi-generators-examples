import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1GetIceServerConfigKey() {
  return ['v1', '/v1/get-ice-server-config', 'POST'] as const
}

export function usePostV1GetIceServerConfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['get-ice-server-config']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['get-ice-server-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['get-ice-server-config']['post']>[0]
      options?: Parameters<(typeof client.v1)['get-ice-server-config']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GetIceServerConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['get-ice-server-config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['get-ice-server-config']['post']>[0]
        options?: Parameters<(typeof client.v1)['get-ice-server-config']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['get-ice-server-config']['post']>[0]
            options?: Parameters<(typeof client.v1)['get-ice-server-config']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['get-ice-server-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SendAlexaOfferToMasterKey() {
  return ['v1', '/v1/send-alexa-offer-to-master', 'POST'] as const
}

export function usePostV1SendAlexaOfferToMaster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['send-alexa-offer-to-master']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['send-alexa-offer-to-master']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['send-alexa-offer-to-master']['post']>[0]
      options?: Parameters<(typeof client.v1)['send-alexa-offer-to-master']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SendAlexaOfferToMasterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['send-alexa-offer-to-master']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['send-alexa-offer-to-master']['post']>[0]
        options?: Parameters<(typeof client.v1)['send-alexa-offer-to-master']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['send-alexa-offer-to-master']['post']>[0]
            options?: Parameters<(typeof client.v1)['send-alexa-offer-to-master']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['send-alexa-offer-to-master'].post(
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
