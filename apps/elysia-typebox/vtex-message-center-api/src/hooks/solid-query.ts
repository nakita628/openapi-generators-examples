import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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
>(params: Parameters<(typeof client.api)['mail-service']['pvt']['providers']>[0]) {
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
        .providers(params)
        .dkim.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiMailServicePvtProvidersEmailProviderDkim<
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
  params: () => Parameters<(typeof client.api)['mail-service']['pvt']['providers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiMailServicePvtProvidersEmailProviderDkimMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
