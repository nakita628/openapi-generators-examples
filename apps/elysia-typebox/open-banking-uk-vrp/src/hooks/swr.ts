import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDomesticVrpConsentsKey() {
  return ['domestic-vrp-consents'] as const
}

export function getDomesticVrpsKey() {
  return ['domestic-vrps'] as const
}

export function getPostDomesticVrpConsentsKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents', 'POST'] as const
}

export function usePostDomesticVrpConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-vrp-consents']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['domestic-vrp-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['domestic-vrp-consents']['post']>[0]
      options: Parameters<(typeof client)['domestic-vrp-consents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomesticVrpConsentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['domestic-vrp-consents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['domestic-vrp-consents']['post']>[0]
        options: Parameters<(typeof client)['domestic-vrp-consents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['domestic-vrp-consents']['post']>[0]
            options: Parameters<(typeof client)['domestic-vrp-consents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['domestic-vrp-consents'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomesticVrpConsentsConsentIdKey(
  params: Parameters<(typeof client)['domestic-vrp-consents']>[0],
) {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/{ConsentId}', params] as const
}

export function useGetDomesticVrpConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrp-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticVrpConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['domestic-vrp-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticVrpConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrp-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticVrpConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['domestic-vrp-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDomesticVrpConsentsConsentIdKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/{ConsentId}', 'PUT'] as const
}

export function usePutDomesticVrpConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrp-consents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>[0]
        options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDomesticVrpConsentsConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>[0]
        options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>[0]
            options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['domestic-vrp-consents'](params).put(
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

export function getDeleteDomesticVrpConsentsConsentIdKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/{ConsentId}', 'DELETE'] as const
}

export function useDeleteDomesticVrpConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrp-consents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDomesticVrpConsentsConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['domestic-vrp-consents'](params).delete(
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

export function getPatchDomesticVrpConsentsConsentIdKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/{ConsentId}', 'PATCH'] as const
}

export function usePatchDomesticVrpConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrp-consents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDomesticVrpConsentsConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>[0]
            options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['domestic-vrp-consents'](params).patch(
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

export function getPostDomesticVrpConsentsConsentIdFundsConfirmationKey() {
  return [
    'domestic-vrp-consents',
    '/domestic-vrp-consents/{ConsentId}/funds-confirmation',
    'POST',
  ] as const
}

export function usePostDomesticVrpConsentsConsentIdFundsConfirmation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrp-consents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomesticVrpConsentsConsentIdFundsConfirmationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']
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
              ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['domestic-vrp-consents'](params)[
          'funds-confirmation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomesticVrpsKey() {
  return ['domestic-vrps', '/domestic-vrps', 'POST'] as const
}

export function usePostDomesticVrps<
  TError = Exclude<Awaited<ReturnType<(typeof client)['domestic-vrps']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['domestic-vrps']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['domestic-vrps']['post']>[0]
      options: Parameters<(typeof client)['domestic-vrps']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomesticVrpsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['domestic-vrps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['domestic-vrps']['post']>[0]
        options: Parameters<(typeof client)['domestic-vrps']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['domestic-vrps']['post']>[0]
            options: Parameters<(typeof client)['domestic-vrps']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['domestic-vrps'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomesticVrpsDomesticVRPIdKey(
  params: Parameters<(typeof client)['domestic-vrps']>[0],
) {
  return ['domestic-vrps', '/domestic-vrps/{DomesticVRPId}', params] as const
}

export function useGetDomesticVrpsDomesticVRPId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrps']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-vrps']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticVrpsDomesticVRPIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['domestic-vrps'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticVrpsDomesticVRPId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrps']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-vrps']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticVrpsDomesticVRPIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['domestic-vrps'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDomesticVrpsDomesticVRPIdPaymentDetailsKey(
  params: Parameters<(typeof client)['domestic-vrps']>[0],
) {
  return ['domestic-vrps', '/domestic-vrps/{DomesticVRPId}/payment-details', params] as const
}

export function useGetDomesticVrpsDomesticVRPIdPaymentDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrps']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticVrpsDomesticVRPIdPaymentDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-vrps'](params)['payment-details'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticVrpsDomesticVRPIdPaymentDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrps']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticVrpsDomesticVRPIdPaymentDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-vrps'](params)['payment-details'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
