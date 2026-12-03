import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1PaymentExperienceWebProfilesKey() {
  return ['v1', '/v1/payment-experience/web-profiles'] as const
}

export function useGetV1PaymentExperienceWebProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentExperienceWebProfilesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['payment-experience']['web-profiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PaymentExperienceWebProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentExperienceWebProfilesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['payment-experience']['web-profiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PaymentExperienceWebProfilesKey() {
  return ['v1', '/v1/payment-experience/web-profiles', 'POST'] as const
}

export function usePostV1PaymentExperienceWebProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['post']>[0]
      options: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PaymentExperienceWebProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['post']>[0]
        options: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['post']>[0]
            options: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['payment-experience']['web-profiles'].post(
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

export function getGetV1PaymentExperienceWebProfilesIdKey(
  params: Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0],
) {
  return ['v1', '/v1/payment-experience/web-profiles/{id}', params] as const
}

export function useGetV1PaymentExperienceWebProfilesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentExperienceWebProfilesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['payment-experience']
          ['web-profiles'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PaymentExperienceWebProfilesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentExperienceWebProfilesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['payment-experience']
          ['web-profiles'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PaymentExperienceWebProfilesIdKey() {
  return ['v1', '/v1/payment-experience/web-profiles/{id}', 'PUT'] as const
}

export function usePutV1PaymentExperienceWebProfilesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PaymentExperienceWebProfilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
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
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['payment-experience']
          ['web-profiles'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PaymentExperienceWebProfilesIdKey() {
  return ['v1', '/v1/payment-experience/web-profiles/{id}', 'DELETE'] as const
}

export function useDeleteV1PaymentExperienceWebProfilesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PaymentExperienceWebProfilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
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
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['payment-experience']
          ['web-profiles'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PaymentExperienceWebProfilesIdKey() {
  return ['v1', '/v1/payment-experience/web-profiles/{id}', 'PATCH'] as const
}

export function usePatchV1PaymentExperienceWebProfilesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PaymentExperienceWebProfilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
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
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['payment-experience']
          ['web-profiles'](params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
