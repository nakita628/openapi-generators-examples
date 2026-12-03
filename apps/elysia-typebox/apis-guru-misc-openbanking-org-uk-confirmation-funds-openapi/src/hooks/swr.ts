import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getFundsConfirmationConsentsKey() {
  return ['funds-confirmation-consents'] as const
}

export function getFundsConfirmationsKey() {
  return ['funds-confirmations'] as const
}

export function getPostFundsConfirmationConsentsKey() {
  return ['funds-confirmation-consents', '/funds-confirmation-consents', 'POST'] as const
}

export function usePostFundsConfirmationConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['funds-confirmation-consents']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['funds-confirmation-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['funds-confirmation-consents']['post']>[0]
      options: Parameters<(typeof client)['funds-confirmation-consents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFundsConfirmationConsentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['funds-confirmation-consents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['funds-confirmation-consents']['post']>[0]
        options: Parameters<(typeof client)['funds-confirmation-consents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['funds-confirmation-consents']['post']>[0]
            options: Parameters<(typeof client)['funds-confirmation-consents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['funds-confirmation-consents'].post(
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

export function getGetFundsConfirmationConsentsConsentIdKey(
  params: Parameters<(typeof client)['funds-confirmation-consents']>[0],
) {
  return [
    'funds-confirmation-consents',
    '/funds-confirmation-consents/{ConsentId}',
    params,
  ] as const
}

export function useGetFundsConfirmationConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['funds-confirmation-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFundsConfirmationConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['funds-confirmation-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFundsConfirmationConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['funds-confirmation-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFundsConfirmationConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['funds-confirmation-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFundsConfirmationConsentsConsentIdKey() {
  return [
    'funds-confirmation-consents',
    '/funds-confirmation-consents/{ConsentId}',
    'DELETE',
  ] as const
}

export function useDeleteFundsConfirmationConsentsConsentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['funds-confirmation-consents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['funds-confirmation-consents']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client)['funds-confirmation-consents']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFundsConfirmationConsentsConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['funds-confirmation-consents']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client)['funds-confirmation-consents']>['delete']>[1]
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
              ReturnType<(typeof client)['funds-confirmation-consents']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['funds-confirmation-consents']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['funds-confirmation-consents'](params).delete(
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

export function getPostFundsConfirmationsKey() {
  return ['funds-confirmations', '/funds-confirmations', 'POST'] as const
}

export function usePostFundsConfirmations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['funds-confirmations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['funds-confirmations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['funds-confirmations']['post']>[0]
      options: Parameters<(typeof client)['funds-confirmations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFundsConfirmationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['funds-confirmations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['funds-confirmations']['post']>[0]
        options: Parameters<(typeof client)['funds-confirmations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['funds-confirmations']['post']>[0]
            options: Parameters<(typeof client)['funds-confirmations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['funds-confirmations'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
