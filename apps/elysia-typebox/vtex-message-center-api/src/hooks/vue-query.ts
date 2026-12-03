import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiMailServicePvtProvidersEmailProviderDkimMutationKey() {
  return ['api', '/api/mail-service/pvt/providers/{EmailProvider}/dkim', 'POST'] as const
}

export function getPostApiMailServicePvtProvidersEmailProviderDkimMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['mail-service']['pvt']['providers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMailServicePvtProvidersEmailProviderDkimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['mail-service'].pvt
        .providers(toValue(params))
        .dkim.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['mail-service']['pvt']['providers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['mail-service']['pvt']['providers']>['dkim']['post']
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
  const mutationDefaults = getPostApiMailServicePvtProvidersEmailProviderDkimMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
