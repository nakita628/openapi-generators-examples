import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiStorageProfileSystemProfilesKey() {
  return ['api', '/api/storage/profile-system/profiles', 'POST'] as const
}

export function usePostApiStorageProfileSystemProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.storage)['profile-system']['profiles']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.storage)['profile-system']['profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.storage)['profile-system']['profiles']['post']>[0]
      options: Parameters<(typeof client.api.storage)['profile-system']['profiles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiStorageProfileSystemProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.storage)['profile-system']['profiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.storage)['profile-system']['profiles']['post']>[0]
        options: Parameters<(typeof client.api.storage)['profile-system']['profiles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.storage)['profile-system']['profiles']['post']>[0]
            options: Parameters<
              (typeof client.api.storage)['profile-system']['profiles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.storage['profile-system'].profiles.post(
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

export function getPutApiStorageProfileSystemProfilesSchemaKey() {
  return ['api', '/api/storage/profile-system/profiles/schema', 'PUT'] as const
}

export function usePutApiStorageProfileSystemProfilesSchema<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']['schema']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']['schema']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.api.storage)['profile-system']['profiles']['schema']['put']
      >[0]
      options: Parameters<
        (typeof client.api.storage)['profile-system']['profiles']['schema']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiStorageProfileSystemProfilesSchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']['schema']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.api.storage)['profile-system']['profiles']['schema']['put']
        >[0]
        options: Parameters<
          (typeof client.api.storage)['profile-system']['profiles']['schema']['put']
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
              (typeof client.api.storage)['profile-system']['profiles']['schema']['put']
            >[0]
            options: Parameters<
              (typeof client.api.storage)['profile-system']['profiles']['schema']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.storage['profile-system'].profiles.schema.put(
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

export function getGetApiStorageProfileSystemProfilesProfileIdKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/storage/profile-system/profiles/{profileId}', params, keyArgs] as const
}

export function useGetApiStorageProfileSystemProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStorageProfileSystemProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiStorageProfileSystemProfilesProfileIdKey() {
  return ['api', '/api/storage/profile-system/profiles/{profileId}', 'DELETE'] as const
}

export function useDeleteApiStorageProfileSystemProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiStorageProfileSystemProfilesProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']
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
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiStorageProfileSystemProfilesProfileIdKey() {
  return ['api', '/api/storage/profile-system/profiles/{profileId}', 'PATCH'] as const
}

export function usePatchApiStorageProfileSystemProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiStorageProfileSystemProfilesProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']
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
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiStorageProfileSystemProfilesProfileIdAddressesKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses',
    params,
    keyArgs,
  ] as const
}

export function useGetApiStorageProfileSystemProfilesProfileIdAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['addresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdAddressesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['addresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStorageProfileSystemProfilesProfileIdAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['addresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdAddressesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['addresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiStorageProfileSystemProfilesProfileIdAddressesKey() {
  return ['api', '/api/storage/profile-system/profiles/{profileId}/addresses', 'POST'] as const
}

export function usePostApiStorageProfileSystemProfilesProfileIdAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['addresses']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiStorageProfileSystemProfilesProfileIdAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['addresses']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['post']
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
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['addresses']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['addresses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .addresses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiStorageProfileSystemProfilesProfileIdAddressesUnmaskKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<
      (typeof client.api.storage)['profile-system']['profiles']
    >['addresses']['unmask']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses/unmask',
    params,
    keyArgs,
  ] as const
}

export function useGetApiStorageProfileSystemProfilesProfileIdAddressesUnmask<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['addresses']['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['addresses']['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.api.storage)['profile-system']['profiles']
      >['addresses']['unmask']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdAddressesUnmaskKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['addresses']['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .addresses.unmask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStorageProfileSystemProfilesProfileIdAddressesUnmask<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['addresses']['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['addresses']['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.api.storage)['profile-system']['profiles']
      >['addresses']['unmask']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdAddressesUnmaskKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['addresses']['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .addresses.unmask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiStorageProfileSystemProfilesProfileIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .addresses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStorageProfileSystemProfilesProfileIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .addresses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiStorageProfileSystemProfilesProfileIdAddressesAddressIdKey() {
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}',
    'DELETE',
  ] as const
}

export function useDeleteApiStorageProfileSystemProfilesProfileIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiStorageProfileSystemProfilesProfileIdAddressesAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['delete']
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
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .addresses(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiStorageProfileSystemProfilesProfileIdAddressesAddressIdKey() {
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}',
    'PATCH',
  ] as const
}

export function usePatchApiStorageProfileSystemProfilesProfileIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['patch']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApiStorageProfileSystemProfilesProfileIdAddressesAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['patch']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['patch']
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
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
              >['patch']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .addresses(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['unmask']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}/unmask',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmask<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
            >['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['unmask']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
            >['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .addresses(params2)
          .unmask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmask<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
            >['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['unmask']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
            >['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .addresses(params2)
          .unmask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['versions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['versions']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}/versions/{addressVersionId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['versions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['versions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
              >['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['versions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
              >['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .addresses(params2)
          .versions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['versions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['versions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
              >['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['versions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
              >['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .addresses(params2)
          .versions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['versions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['versions']
    >['unmask']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}/versions/{addressVersionId}/unmask',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmask<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['versions']
        >['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['versions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
              >['versions']
            >['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['versions']
      >['unmask']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
              >['versions']
            >['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .addresses(params2)
          .versions(params3)
          .unmask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmask<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['versions']
        >['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['versions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
              >['versions']
            >['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['versions']
      >['unmask']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
              >['versions']
            >['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .addresses(params2)
          .versions(params3)
          .unmask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiStorageProfileSystemProfilesProfileIdPurchaseInfoKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['purchase-info']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/purchase-info',
    params,
    keyArgs,
  ] as const
}

export function useGetApiStorageProfileSystemProfilesProfileIdPurchaseInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['purchase-info']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['purchase-info']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdPurchaseInfoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['purchase-info']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          ['purchase-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStorageProfileSystemProfilesProfileIdPurchaseInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['purchase-info']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['purchase-info']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdPurchaseInfoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['purchase-info']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          ['purchase-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiStorageProfileSystemProfilesProfileIdPurchaseInfoKey() {
  return ['api', '/api/storage/profile-system/profiles/{profileId}/purchase-info', 'POST'] as const
}

export function usePostApiStorageProfileSystemProfilesProfileIdPurchaseInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['purchase-info']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiStorageProfileSystemProfilesProfileIdPurchaseInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['purchase-info']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['post']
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
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['purchase-info']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['purchase-info']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          ['purchase-info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiStorageProfileSystemProfilesProfileIdPurchaseInfoKey() {
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/purchase-info',
    'DELETE',
  ] as const
}

export function useDeleteApiStorageProfileSystemProfilesProfileIdPurchaseInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['purchase-info']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiStorageProfileSystemProfilesProfileIdPurchaseInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['purchase-info']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['delete']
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
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['purchase-info']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['purchase-info']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          ['purchase-info'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiStorageProfileSystemProfilesProfileIdPurchaseInfoKey() {
  return ['api', '/api/storage/profile-system/profiles/{profileId}/purchase-info', 'PATCH'] as const
}

export function usePatchApiStorageProfileSystemProfilesProfileIdPurchaseInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['purchase-info']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['patch']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiStorageProfileSystemProfilesProfileIdPurchaseInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['purchase-info']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['patch']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['patch']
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
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['purchase-info']['patch']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['purchase-info']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          ['purchase-info'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
) {
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/purchase-info/unmask',
    params,
  ] as const
}

export function useGetApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmask<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['purchase-info']['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.api.storage)['profile-system']['profiles']
      >['purchase-info']['unmask']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['purchase-info']['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          ['purchase-info'].unmask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmask<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['purchase-info']['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.api.storage)['profile-system']['profiles']
      >['purchase-info']['unmask']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.storage)['profile-system']['profiles']
            >['purchase-info']['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          ['purchase-info'].unmask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiStorageProfileSystemProfilesProfileIdUnmaskKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/unmask',
    params,
    keyArgs,
  ] as const
}

export function useGetApiStorageProfileSystemProfilesProfileIdUnmask<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdUnmaskKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .unmask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStorageProfileSystemProfilesProfileIdUnmask<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdUnmaskKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .unmask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
  >[0],
) {
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/versions/{profileVersionId}',
    params,
    params2,
  ] as const
}

export function useGetApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
    >['unmask']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/versions/{profileVersionId}/unmask',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmask<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
        >['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
            >['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
      >['unmask']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
            >['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .versions(params2)
          .unmask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmask<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
        >['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
            >['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
      >['unmask']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
            >['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(params)
          .versions(params2)
          .unmask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiStorageProfileSystemProspectsKey() {
  return ['api', '/api/storage/profile-system/prospects', 'POST'] as const
}

export function usePostApiStorageProfileSystemProspects<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.storage)['profile-system']['prospects']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.storage)['profile-system']['prospects']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.storage)['profile-system']['prospects']['post']>[0]
      options: Parameters<(typeof client.api.storage)['profile-system']['prospects']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiStorageProfileSystemProspectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.storage)['profile-system']['prospects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.storage)['profile-system']['prospects']['post']>[0]
        options: Parameters<(typeof client.api.storage)['profile-system']['prospects']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.storage)['profile-system']['prospects']['post']>[0]
            options: Parameters<
              (typeof client.api.storage)['profile-system']['prospects']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.storage['profile-system'].prospects.post(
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

export function getGetApiStorageProfileSystemProspectsProspectIdKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
) {
  return ['api', '/api/storage/profile-system/prospects/{prospectId}', params] as const
}

export function useGetApiStorageProfileSystemProspectsProspectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProspectsProspectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .prospects(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStorageProfileSystemProspectsProspectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProspectsProspectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .prospects(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiStorageProfileSystemProspectsProspectIdKey() {
  return ['api', '/api/storage/profile-system/prospects/{prospectId}', 'DELETE'] as const
}

export function useDeleteApiStorageProfileSystemProspectsProspectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiStorageProfileSystemProspectsProspectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']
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
              ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.storage['profile-system']
          .prospects(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiStorageProfileSystemProspectsProspectIdKey() {
  return ['api', '/api/storage/profile-system/prospects/{prospectId}', 'PATCH'] as const
}

export function usePatchApiStorageProfileSystemProspectsProspectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiStorageProfileSystemProspectsProspectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']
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
              ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.storage['profile-system']
          .prospects(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiStorageProfileSystemProspectsProspectIdUnmaskKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/prospects/{prospectId}/unmask',
    params,
    keyArgs,
  ] as const
}

export function useGetApiStorageProfileSystemProspectsProspectIdUnmask<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProspectsProspectIdUnmaskKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .prospects(params)
          .unmask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStorageProfileSystemProspectsProspectIdUnmask<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiStorageProfileSystemProspectsProspectIdUnmaskKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.storage['profile-system']
          .prospects(params)
          .unmask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
