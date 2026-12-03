import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1GetIceServerConfigMutationKey() {
  return ['v1', '/v1/get-ice-server-config', 'POST'] as const
}

export function getPostV1GetIceServerConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['get-ice-server-config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['get-ice-server-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['get-ice-server-config']['post']>[0]
      options?: Parameters<(typeof client.v1)['get-ice-server-config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GetIceServerConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['get-ice-server-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1GetIceServerConfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['get-ice-server-config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['get-ice-server-config']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['get-ice-server-config']['post']>[0]
            options?: Parameters<(typeof client.v1)['get-ice-server-config']['post']>[1]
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
    const mutationDefaults = getPostV1GetIceServerConfigMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1SendAlexaOfferToMasterMutationKey() {
  return ['v1', '/v1/send-alexa-offer-to-master', 'POST'] as const
}

export function getPostV1SendAlexaOfferToMasterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['send-alexa-offer-to-master']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['send-alexa-offer-to-master']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['send-alexa-offer-to-master']['post']>[0]
      options?: Parameters<(typeof client.v1)['send-alexa-offer-to-master']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SendAlexaOfferToMasterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['send-alexa-offer-to-master'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SendAlexaOfferToMaster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['send-alexa-offer-to-master']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['send-alexa-offer-to-master']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['send-alexa-offer-to-master']['post']>[0]
            options?: Parameters<(typeof client.v1)['send-alexa-offer-to-master']['post']>[1]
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
    const mutationDefaults = getPostV1SendAlexaOfferToMasterMutationOptions<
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
