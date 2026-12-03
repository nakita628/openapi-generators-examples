import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAdminKey() {
  return ['admin'] as const
}

export function getGetAdminDirectoryV1CustomerCustomerIdDevicesChromeosKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos',
    params,
    keyArgs,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerIdDevicesChromeos<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdDevicesChromeosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.chromeos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerIdDevicesChromeos<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdDevicesChromeosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.chromeos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOuKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos/moveDevicesToOu',
    'POST',
  ] as const
}

export function usePostAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOu<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.admin.directory.v1.customer
        >['devices']['chromeos']['moveDevicesToOu']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1.customer
            >['devices']['chromeos']['moveDevicesToOu']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.customer
          >['devices']['chromeos']['moveDevicesToOu']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.customer
          >['devices']['chromeos']['moveDevicesToOu']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOuKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1.customer
            >['devices']['chromeos']['moveDevicesToOu']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.customer
          >['devices']['chromeos']['moveDevicesToOu']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.customer
          >['devices']['chromeos']['moveDevicesToOu']['post']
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
                typeof client.admin.directory.v1.customer
              >['devices']['chromeos']['moveDevicesToOu']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.admin.directory.v1.customer
              >['devices']['chromeos']['moveDevicesToOu']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.chromeos.moveDevicesToOu.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdKey(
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
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.chromeos(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdKey(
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
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.chromeos(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}',
    'PUT',
  ] as const
}

export function usePutAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
          >['put']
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
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.chromeos(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}',
    'PATCH',
  ] as const
}

export function usePatchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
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
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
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
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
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
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.chromeos(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
    >['commands']
  >[0],
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}/commands/{commandId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
          >['commands']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
    >['commands']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
              >['commands']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
        >['commands']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdKey(
            params,
            params2,
            params3,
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
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
              >['commands']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.chromeos(params2)
          .commands(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
          >['commands']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
    >['commands']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
              >['commands']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
        >['commands']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdKey(
            params,
            params2,
            params3,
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
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
              >['commands']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.chromeos(params2)
          .commands(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdActionKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos/{resourceId}/action',
    'POST',
  ] as const
}

export function usePostAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
        >['action']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
            >['action']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
          >['action']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
          >['action']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
            >['action']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
          >['action']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
          >['action']['post']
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
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
              >['action']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
              >['action']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.chromeos(params2)
          .action.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatusKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos:batchChangeStatus',
    'POST',
  ] as const
}

export function usePostAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.admin.directory.v1.customer
        >['devices']['chromeos:batchChangeStatus']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1.customer
            >['devices']['chromeos:batchChangeStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.customer
          >['devices']['chromeos:batchChangeStatus']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.customer
          >['devices']['chromeos:batchChangeStatus']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1.customer
            >['devices']['chromeos:batchChangeStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.customer
          >['devices']['chromeos:batchChangeStatus']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.customer
          >['devices']['chromeos:batchChangeStatus']['post']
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
                typeof client.admin.directory.v1.customer
              >['devices']['chromeos:batchChangeStatus']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.admin.directory.v1.customer
              >['devices']['chromeos:batchChangeStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices['chromeos:batchChangeStatus'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerIdDevicesMobileKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/mobile',
    params,
    keyArgs,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerIdDevicesMobile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdDevicesMobileKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.mobile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerIdDevicesMobile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdDevicesMobileKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.mobile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/mobile/{resourceId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdKey(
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
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.mobile(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdKey(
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
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.mobile(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/mobile/{resourceId}',
    'DELETE',
  ] as const
}

export function useDeleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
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
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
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
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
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
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.mobile(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdActionKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/mobile/{resourceId}/action',
    'POST',
  ] as const
}

export function usePostAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
        >['action']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
            >['action']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
          >['action']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
          >['action']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
            >['action']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
          >['action']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
          >['action']['post']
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
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
              >['action']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
              >['action']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .devices.mobile(params2)
          .action.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerIdOrgunitsKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/customer/{customerId}/orgunits', params, keyArgs] as const
}

export function useGetAdminDirectoryV1CustomerCustomerIdOrgunits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdOrgunitsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .orgunits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerIdOrgunits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdOrgunitsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .orgunits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1CustomerCustomerIdOrgunitsKey() {
  return ['admin', '/admin/directory/v1/customer/{customerId}/orgunits', 'POST'] as const
}

export function usePostAdminDirectoryV1CustomerCustomerIdOrgunits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1CustomerCustomerIdOrgunitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']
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
              ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .orgunits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0],
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
    params,
    params2,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .orgunits(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .orgunits(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
    'PUT',
  ] as const
}

export function usePutAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .orgunits(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
    'DELETE',
  ] as const
}

export function useDeleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['delete']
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
                ReturnType<typeof client.admin.directory.v1.customer>['orgunits']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['orgunits']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .orgunits(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
    'PATCH',
  ] as const
}

export function usePatchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .orgunits(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerIdSchemasKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
) {
  return ['admin', '/admin/directory/v1/customer/{customerId}/schemas', params] as const
}

export function useGetAdminDirectoryV1CustomerCustomerIdSchemas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdSchemasKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerIdSchemas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdSchemasKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1CustomerCustomerIdSchemasKey() {
  return ['admin', '/admin/directory/v1/customer/{customerId}/schemas', 'POST'] as const
}

export function usePostAdminDirectoryV1CustomerCustomerIdSchemas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1CustomerCustomerIdSchemasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']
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
              ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .schemas.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0],
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}',
    params,
    params2,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .schemas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .schemas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyKey() {
  return ['admin', '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}', 'PUT'] as const
}

export function usePutAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .schemas(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}',
    'DELETE',
  ] as const
}

export function useDeleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .schemas(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}',
    'PATCH',
  ] as const
}

export function usePatchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .schemas(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerDomainaliasesKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/domainaliases',
    params,
    keyArgs,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerDomainaliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerDomainaliasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .domainaliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerDomainaliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerDomainaliasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .domainaliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1CustomerCustomerDomainaliasesKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/domainaliases', 'POST'] as const
}

export function usePostAdminDirectoryV1CustomerCustomerDomainaliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1CustomerCustomerDomainaliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']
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
              ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .domainaliases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>[0],
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/domainaliases/{domainAliasName}',
    params,
    params2,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .domainaliases(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .domainaliases(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/domainaliases/{domainAliasName}',
    'DELETE',
  ] as const
}

export function useDeleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']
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
            ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']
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
            ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']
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
                ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .domainaliases(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerDomainsKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
) {
  return ['admin', '/admin/directory/v1/customer/{customer}/domains', params] as const
}

export function useGetAdminDirectoryV1CustomerCustomerDomains<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerDomainsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerDomains<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerDomainsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1CustomerCustomerDomainsKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/domains', 'POST'] as const
}

export function usePostAdminDirectoryV1CustomerCustomerDomains<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1CustomerCustomerDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']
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
              ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .domains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerDomainsDomainNameKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']>[0],
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/domains/{domainName}',
    params,
    params2,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerDomainsDomainName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerDomainsDomainNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .domains(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerDomainsDomainName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerDomainsDomainNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .domains(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1CustomerCustomerDomainsDomainNameKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/domains/{domainName}',
    'DELETE',
  ] as const
}

export function useDeleteAdminDirectoryV1CustomerCustomerDomainsDomainName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminDirectoryV1CustomerCustomerDomainsDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .domains(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerResourcesBuildingsKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/buildings',
    params,
    keyArgs,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerResourcesBuildings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerResourcesBuildingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.buildings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerResourcesBuildings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerResourcesBuildingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.buildings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1CustomerCustomerResourcesBuildingsKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/resources/buildings', 'POST'] as const
}

export function usePostAdminDirectoryV1CustomerCustomerResourcesBuildings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1CustomerCustomerResourcesBuildingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['post']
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
                typeof client.admin.directory.v1.customer
              >['resources']['buildings']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.admin.directory.v1.customer
              >['resources']['buildings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.buildings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
  >[0],
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
    params,
    params2,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.buildings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.buildings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
    'PUT',
  ] as const
}

export function usePutAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
          >['put']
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
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.buildings(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
    'DELETE',
  ] as const
}

export function useDeleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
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
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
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
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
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
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.buildings(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
    'PATCH',
  ] as const
}

export function usePatchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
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
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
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
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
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
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.buildings(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerResourcesCalendarsKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/calendars',
    params,
    keyArgs,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerResourcesCalendars<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerResourcesCalendarsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.calendars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerResourcesCalendars<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerResourcesCalendarsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.calendars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1CustomerCustomerResourcesCalendarsKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/resources/calendars', 'POST'] as const
}

export function usePostAdminDirectoryV1CustomerCustomerResourcesCalendars<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1CustomerCustomerResourcesCalendarsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['post']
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
                typeof client.admin.directory.v1.customer
              >['resources']['calendars']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.admin.directory.v1.customer
              >['resources']['calendars']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.calendars.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
  >[0],
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
    params,
    params2,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdKey(
            params,
            params2,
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
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.calendars(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdKey(
            params,
            params2,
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
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.calendars(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
    'PUT',
  ] as const
}

export function usePutAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
          >['put']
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
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.calendars(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
    'DELETE',
  ] as const
}

export function useDeleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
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
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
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
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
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
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.calendars(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
    'PATCH',
  ] as const
}

export function usePatchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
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
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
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
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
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
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.calendars(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerResourcesFeaturesKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/features',
    params,
    keyArgs,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerResourcesFeatures<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerResourcesFeaturesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerResourcesFeatures<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerResourcesFeaturesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1CustomerCustomerResourcesFeaturesKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/resources/features', 'POST'] as const
}

export function usePostAdminDirectoryV1CustomerCustomerResourcesFeatures<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1CustomerCustomerResourcesFeaturesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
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
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.features.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
  >[0],
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
    params,
    params2,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.features(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.features(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
    'PUT',
  ] as const
}

export function usePutAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
          >['put']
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
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.features(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
    'DELETE',
  ] as const
}

export function useDeleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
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
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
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
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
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
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.features(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
    'PATCH',
  ] as const
}

export function usePatchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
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
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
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
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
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
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.features(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRenameKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/features/{oldName}/rename',
    'POST',
  ] as const
}

export function usePostAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRename<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
        >['rename']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
            >['rename']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
          >['rename']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
          >['rename']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRenameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
            >['rename']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
          >['rename']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
          >['rename']['post']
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
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
              >['rename']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
              >['rename']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .resources.features(params2)
          .rename.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerRoleassignmentsKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/roleassignments',
    params,
    keyArgs,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerRoleassignments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerRoleassignmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roleassignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerRoleassignments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerRoleassignmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roleassignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1CustomerCustomerRoleassignmentsKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/roleassignments', 'POST'] as const
}

export function usePostAdminDirectoryV1CustomerCustomerRoleassignments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1CustomerCustomerRoleassignmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']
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
              ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roleassignments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>[0],
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/roleassignments/{roleAssignmentId}',
    params,
    params2,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roleassignments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roleassignments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/roleassignments/{roleAssignmentId}',
    'DELETE',
  ] as const
}

export function useDeleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']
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
            ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']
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
            ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']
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
                ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roleassignments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerRolesKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/customer/{customer}/roles', params, keyArgs] as const
}

export function useGetAdminDirectoryV1CustomerCustomerRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerRolesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerRolesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1CustomerCustomerRolesKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/roles', 'POST'] as const
}

export function usePostAdminDirectoryV1CustomerCustomerRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1CustomerCustomerRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']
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
              ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerRolesALLPrivilegesKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
) {
  return ['admin', '/admin/directory/v1/customer/{customer}/roles/ALL/privileges', params] as const
}

export function useGetAdminDirectoryV1CustomerCustomerRolesALLPrivileges<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['roles']['ALL']['privileges']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1.customer
            >['roles']['ALL']['privileges']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['roles']['ALL']['privileges']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerRolesALLPrivilegesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1.customer
            >['roles']['ALL']['privileges']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roles.ALL.privileges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerRolesALLPrivileges<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['roles']['ALL']['privileges']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1.customer
            >['roles']['ALL']['privileges']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['roles']['ALL']['privileges']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerRolesALLPrivilegesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1.customer
            >['roles']['ALL']['privileges']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roles.ALL.privileges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomerCustomerRolesRoleIdKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0],
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/roles/{roleId}',
    params,
    params2,
  ] as const
}

export function useGetAdminDirectoryV1CustomerCustomerRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerRolesRoleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomerCustomerRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomerCustomerRolesRoleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminDirectoryV1CustomerCustomerRolesRoleIdKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/roles/{roleId}', 'PUT'] as const
}

export function usePutAdminDirectoryV1CustomerCustomerRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminDirectoryV1CustomerCustomerRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roles(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1CustomerCustomerRolesRoleIdKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/roles/{roleId}', 'DELETE'] as const
}

export function useDeleteAdminDirectoryV1CustomerCustomerRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminDirectoryV1CustomerCustomerRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roles(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminDirectoryV1CustomerCustomerRolesRoleIdKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/roles/{roleId}', 'PATCH'] as const
}

export function usePatchAdminDirectoryV1CustomerCustomerRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdminDirectoryV1CustomerCustomerRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customer(params)
          .roles(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1CustomersCustomerKeyKey(
  params: Parameters<typeof client.admin.directory.v1.customers>[0],
) {
  return ['admin', '/admin/directory/v1/customers/{customerKey}', params] as const
}

export function useGetAdminDirectoryV1CustomersCustomerKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomersCustomerKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1CustomersCustomerKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1CustomersCustomerKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminDirectoryV1CustomersCustomerKeyKey() {
  return ['admin', '/admin/directory/v1/customers/{customerKey}', 'PUT'] as const
}

export function usePutAdminDirectoryV1CustomersCustomerKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminDirectoryV1CustomersCustomerKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminDirectoryV1CustomersCustomerKeyKey() {
  return ['admin', '/admin/directory/v1/customers/{customerKey}', 'PATCH'] as const
}

export function usePatchAdminDirectoryV1CustomersCustomerKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdminDirectoryV1CustomersCustomerKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .customers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1GroupsKey(
  options?: Parameters<typeof client.admin.directory.v1.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/groups', keyArgs] as const
}

export function useGetAdminDirectoryV1Groups<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.directory.v1.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1GroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1Groups<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.directory.v1.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1GroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1GroupsKey() {
  return ['admin', '/admin/directory/v1/groups', 'POST'] as const
}

export function usePostAdminDirectoryV1Groups<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.directory.v1.groups.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.directory.v1.groups.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.directory.v1.groups.post>[0]
      options?: Parameters<typeof client.admin.directory.v1.groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1GroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.directory.v1.groups.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.directory.v1.groups.post>[0]
        options?: Parameters<typeof client.admin.directory.v1.groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.directory.v1.groups.post>[0]
            options?: Parameters<typeof client.admin.directory.v1.groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1.groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1GroupsGroupKeyKey(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
) {
  return ['admin', '/admin/directory/v1/groups/{groupKey}', params] as const
}

export function useGetAdminDirectoryV1GroupsGroupKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1GroupsGroupKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1GroupsGroupKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1GroupsGroupKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminDirectoryV1GroupsGroupKeyKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}', 'PUT'] as const
}

export function usePutAdminDirectoryV1GroupsGroupKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminDirectoryV1GroupsGroupKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1GroupsGroupKeyKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}', 'DELETE'] as const
}

export function useDeleteAdminDirectoryV1GroupsGroupKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminDirectoryV1GroupsGroupKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminDirectoryV1GroupsGroupKeyKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}', 'PATCH'] as const
}

export function usePatchAdminDirectoryV1GroupsGroupKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdminDirectoryV1GroupsGroupKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1GroupsGroupKeyAliasesKey(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
) {
  return ['admin', '/admin/directory/v1/groups/{groupKey}/aliases', params] as const
}

export function useGetAdminDirectoryV1GroupsGroupKeyAliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1GroupsGroupKeyAliasesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1GroupsGroupKeyAliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1GroupsGroupKeyAliasesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1GroupsGroupKeyAliasesKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}/aliases', 'POST'] as const
}

export function usePostAdminDirectoryV1GroupsGroupKeyAliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1GroupsGroupKeyAliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']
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
              ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .aliases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1GroupsGroupKeyAliasesAliasKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}/aliases/{alias}', 'DELETE'] as const
}

export function useDeleteAdminDirectoryV1GroupsGroupKeyAliasesAlias<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminDirectoryV1GroupsGroupKeyAliasesAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .aliases(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyKey(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>[0],
) {
  return [
    'admin',
    '/admin/directory/v1/groups/{groupKey}/hasMember/{memberKey}',
    params,
    params2,
  ] as const
}

export function useGetAdminDirectoryV1GroupsGroupKeyHasMemberMemberKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .hasMember(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1GroupsGroupKeyHasMemberMemberKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .hasMember(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminDirectoryV1GroupsGroupKeyMembersKey(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/groups/{groupKey}/members', params, keyArgs] as const
}

export function useGetAdminDirectoryV1GroupsGroupKeyMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1GroupsGroupKeyMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1GroupsGroupKeyMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1GroupsGroupKeyMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1GroupsGroupKeyMembersKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}/members', 'POST'] as const
}

export function usePostAdminDirectoryV1GroupsGroupKeyMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.groups>['members']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1GroupsGroupKeyMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.groups>['members']['post']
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
              ReturnType<typeof client.admin.directory.v1.groups>['members']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.groups>['members']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1GroupsGroupKeyMembersMemberKeyKey(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0],
) {
  return [
    'admin',
    '/admin/directory/v1/groups/{groupKey}/members/{memberKey}',
    params,
    params2,
  ] as const
}

export function useGetAdminDirectoryV1GroupsGroupKeyMembersMemberKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1GroupsGroupKeyMembersMemberKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .members(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1GroupsGroupKeyMembersMemberKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1GroupsGroupKeyMembersMemberKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .members(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminDirectoryV1GroupsGroupKeyMembersMemberKeyKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}/members/{memberKey}', 'PUT'] as const
}

export function usePutAdminDirectoryV1GroupsGroupKeyMembersMemberKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminDirectoryV1GroupsGroupKeyMembersMemberKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .members(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1GroupsGroupKeyMembersMemberKeyKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}/members/{memberKey}', 'DELETE'] as const
}

export function useDeleteAdminDirectoryV1GroupsGroupKeyMembersMemberKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminDirectoryV1GroupsGroupKeyMembersMemberKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminDirectoryV1GroupsGroupKeyMembersMemberKeyKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}/members/{memberKey}', 'PATCH'] as const
}

export function usePatchAdminDirectoryV1GroupsGroupKeyMembersMemberKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdminDirectoryV1GroupsGroupKeyMembersMemberKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .groups(params)
          .members(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1UsersKey(
  options?: Parameters<typeof client.admin.directory.v1.users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/users', keyArgs] as const
}

export function useGetAdminDirectoryV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.directory.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.directory.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1UsersKey() {
  return ['admin', '/admin/directory/v1/users', 'POST'] as const
}

export function usePostAdminDirectoryV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.directory.v1.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.directory.v1.users.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.directory.v1.users.post>[0]
      options?: Parameters<typeof client.admin.directory.v1.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1UsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.directory.v1.users.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.directory.v1.users.post>[0]
        options?: Parameters<typeof client.admin.directory.v1.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.directory.v1.users.post>[0]
            options?: Parameters<typeof client.admin.directory.v1.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDirectoryV1UsersWatchKey() {
  return ['admin', '/admin/directory/v1/users/watch', 'POST'] as const
}

export function usePostAdminDirectoryV1UsersWatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.directory.v1.users.watch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.directory.v1.users.watch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.directory.v1.users.watch.post>[0]
      options?: Parameters<typeof client.admin.directory.v1.users.watch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1UsersWatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.directory.v1.users.watch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.directory.v1.users.watch.post>[0]
        options?: Parameters<typeof client.admin.directory.v1.users.watch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.directory.v1.users.watch.post>[0]
            options?: Parameters<typeof client.admin.directory.v1.users.watch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1.users.watch.post(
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

export function getGetAdminDirectoryV1UsersUserKeyKey(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/users/{userKey}', params, keyArgs] as const
}

export function useGetAdminDirectoryV1UsersUserKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1UsersUserKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminDirectoryV1UsersUserKeyKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}', 'PUT'] as const
}

export function usePutAdminDirectoryV1UsersUserKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminDirectoryV1UsersUserKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1UsersUserKeyKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}', 'DELETE'] as const
}

export function useDeleteAdminDirectoryV1UsersUserKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminDirectoryV1UsersUserKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminDirectoryV1UsersUserKeyKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}', 'PATCH'] as const
}

export function usePatchAdminDirectoryV1UsersUserKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdminDirectoryV1UsersUserKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1UsersUserKeyAliasesKey(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/users/{userKey}/aliases', params, keyArgs] as const
}

export function useGetAdminDirectoryV1UsersUserKeyAliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyAliasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1UsersUserKeyAliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyAliasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1UsersUserKeyAliasesKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/aliases', 'POST'] as const
}

export function usePostAdminDirectoryV1UsersUserKeyAliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1UsersUserKeyAliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']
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
              ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .aliases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDirectoryV1UsersUserKeyAliasesWatchKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/aliases/watch', 'POST'] as const
}

export function usePostAdminDirectoryV1UsersUserKeyAliasesWatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1UsersUserKeyAliasesWatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']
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
              ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .aliases.watch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1UsersUserKeyAliasesAliasKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/aliases/{alias}', 'DELETE'] as const
}

export function useDeleteAdminDirectoryV1UsersUserKeyAliasesAlias<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminDirectoryV1UsersUserKeyAliasesAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .aliases(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1UsersUserKeyAspsKey(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
) {
  return ['admin', '/admin/directory/v1/users/{userKey}/asps', params] as const
}

export function useGetAdminDirectoryV1UsersUserKeyAsps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyAspsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .asps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1UsersUserKeyAsps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyAspsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .asps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminDirectoryV1UsersUserKeyAspsCodeIdKey(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']>[0],
) {
  return ['admin', '/admin/directory/v1/users/{userKey}/asps/{codeId}', params, params2] as const
}

export function useGetAdminDirectoryV1UsersUserKeyAspsCodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyAspsCodeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .asps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1UsersUserKeyAspsCodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyAspsCodeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .asps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1UsersUserKeyAspsCodeIdKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/asps/{codeId}', 'DELETE'] as const
}

export function useDeleteAdminDirectoryV1UsersUserKeyAspsCodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminDirectoryV1UsersUserKeyAspsCodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .asps(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDirectoryV1UsersUserKeyMakeAdminKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/makeAdmin', 'POST'] as const
}

export function usePostAdminDirectoryV1UsersUserKeyMakeAdmin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1UsersUserKeyMakeAdminKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']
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
              ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .makeAdmin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1UsersUserKeyPhotosThumbnailKey(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
) {
  return ['admin', '/admin/directory/v1/users/{userKey}/photos/thumbnail', params] as const
}

export function useGetAdminDirectoryV1UsersUserKeyPhotosThumbnail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyPhotosThumbnailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .photos.thumbnail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1UsersUserKeyPhotosThumbnail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyPhotosThumbnailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .photos.thumbnail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminDirectoryV1UsersUserKeyPhotosThumbnailKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/photos/thumbnail', 'PUT'] as const
}

export function usePutAdminDirectoryV1UsersUserKeyPhotosThumbnail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminDirectoryV1UsersUserKeyPhotosThumbnailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']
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
              ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .photos.thumbnail.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1UsersUserKeyPhotosThumbnailKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/photos/thumbnail', 'DELETE'] as const
}

export function useDeleteAdminDirectoryV1UsersUserKeyPhotosThumbnail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminDirectoryV1UsersUserKeyPhotosThumbnailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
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
              ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .photos.thumbnail.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminDirectoryV1UsersUserKeyPhotosThumbnailKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/photos/thumbnail', 'PATCH'] as const
}

export function usePatchAdminDirectoryV1UsersUserKeyPhotosThumbnail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdminDirectoryV1UsersUserKeyPhotosThumbnailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']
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
              ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .photos.thumbnail.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDirectoryV1UsersUserKeySignOutKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/signOut', 'POST'] as const
}

export function usePostAdminDirectoryV1UsersUserKeySignOut<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1UsersUserKeySignOutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']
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
              ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .signOut.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1UsersUserKeyTokensKey(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
) {
  return ['admin', '/admin/directory/v1/users/{userKey}/tokens', params] as const
}

export function useGetAdminDirectoryV1UsersUserKeyTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyTokensKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1UsersUserKeyTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyTokensKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminDirectoryV1UsersUserKeyTokensClientIdKey(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']>[0],
) {
  return [
    'admin',
    '/admin/directory/v1/users/{userKey}/tokens/{clientId}',
    params,
    params2,
  ] as const
}

export function useGetAdminDirectoryV1UsersUserKeyTokensClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyTokensClientIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .tokens(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1UsersUserKeyTokensClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyTokensClientIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .tokens(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1UsersUserKeyTokensClientIdKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/tokens/{clientId}', 'DELETE'] as const
}

export function useDeleteAdminDirectoryV1UsersUserKeyTokensClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminDirectoryV1UsersUserKeyTokensClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']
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
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .tokens(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOffKey() {
  return [
    'admin',
    '/admin/directory/v1/users/{userKey}/twoStepVerification/turnOff',
    'POST',
  ] as const
}

export function usePostAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOff<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.users>['twoStepVerification']['turnOff']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1.users
            >['twoStepVerification']['turnOff']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.users
          >['twoStepVerification']['turnOff']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.users
          >['twoStepVerification']['turnOff']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOffKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1.users
            >['twoStepVerification']['turnOff']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.users
          >['twoStepVerification']['turnOff']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.users
          >['twoStepVerification']['turnOff']['post']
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
                typeof client.admin.directory.v1.users
              >['twoStepVerification']['turnOff']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.admin.directory.v1.users
              >['twoStepVerification']['turnOff']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .twoStepVerification.turnOff.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDirectoryV1UsersUserKeyUndeleteKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/undelete', 'POST'] as const
}

export function usePostAdminDirectoryV1UsersUserKeyUndelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1UsersUserKeyUndeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']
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
              ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .undelete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1UsersUserKeyVerificationCodesKey(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
) {
  return ['admin', '/admin/directory/v1/users/{userKey}/verificationCodes', params] as const
}

export function useGetAdminDirectoryV1UsersUserKeyVerificationCodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyVerificationCodesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .verificationCodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1UsersUserKeyVerificationCodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1UsersUserKeyVerificationCodesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .verificationCodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1UsersUserKeyVerificationCodesGenerateKey() {
  return [
    'admin',
    '/admin/directory/v1/users/{userKey}/verificationCodes/generate',
    'POST',
  ] as const
}

export function usePostAdminDirectoryV1UsersUserKeyVerificationCodesGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['generate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1.users
            >['verificationCodes']['generate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.users
          >['verificationCodes']['generate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.users
          >['verificationCodes']['generate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1UsersUserKeyVerificationCodesGenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1.users
            >['verificationCodes']['generate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.users
          >['verificationCodes']['generate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.users
          >['verificationCodes']['generate']['post']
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
                typeof client.admin.directory.v1.users
              >['verificationCodes']['generate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.admin.directory.v1.users
              >['verificationCodes']['generate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .verificationCodes.generate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDirectoryV1UsersUserKeyVerificationCodesInvalidateKey() {
  return [
    'admin',
    '/admin/directory/v1/users/{userKey}/verificationCodes/invalidate',
    'POST',
  ] as const
}

export function usePostAdminDirectoryV1UsersUserKeyVerificationCodesInvalidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.admin.directory.v1.users
        >['verificationCodes']['invalidate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1.users
            >['verificationCodes']['invalidate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.users
          >['verificationCodes']['invalidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.users
          >['verificationCodes']['invalidate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1UsersUserKeyVerificationCodesInvalidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1.users
            >['verificationCodes']['invalidate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.users
          >['verificationCodes']['invalidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1.users
          >['verificationCodes']['invalidate']['post']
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
                typeof client.admin.directory.v1.users
              >['verificationCodes']['invalidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.admin.directory.v1.users
              >['verificationCodes']['invalidate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1
          .users(params)
          .verificationCodes.invalidate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1NameKey(
  params: Parameters<typeof client.admin.directory.v1>[0],
) {
  return ['admin', '/admin/directory/v1/{name}', params] as const
}

export function useGetAdminDirectoryV1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1NameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.directory.v1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1NameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory.v1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdminDirectoryV1NameKey() {
  return ['admin', '/admin/directory/v1/{name}', 'DELETE'] as const
}

export function useDeleteAdminDirectoryV1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.directory.v1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminDirectoryV1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.directory.v1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.directory.v1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.directory.v1>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory
          .v1(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminDirectoryV1NameKey() {
  return ['admin', '/admin/directory/v1/{name}', 'PATCH'] as const
}

export function usePatchAdminDirectoryV1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdminDirectoryV1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.directory.v1>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.admin.directory.v1>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.directory.v1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.admin.directory.v1>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory.v1(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1ParentChromePrintServersKey(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/{parent}/chrome/printServers', params, keyArgs] as const
}

export function useGetAdminDirectoryV1ParentChromePrintServers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1ParentChromePrintServersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory
          .v1(params)
          .chrome.printServers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1ParentChromePrintServers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1ParentChromePrintServersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory
          .v1(params)
          .chrome.printServers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1ParentChromePrintServersKey() {
  return ['admin', '/admin/directory/v1/{parent}/chrome/printServers', 'POST'] as const
}

export function usePostAdminDirectoryV1ParentChromePrintServers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1ParentChromePrintServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']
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
              ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory
          .v1(params)
          .chrome.printServers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServersKey() {
  return [
    'admin',
    '/admin/directory/v1/{parent}/chrome/printServers:batchCreatePrintServers',
    'POST',
  ] as const
}

export function usePostAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.admin.directory.v1
        >['chrome']['printServers:batchCreatePrintServers']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1
            >['chrome']['printServers:batchCreatePrintServers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printServers:batchCreatePrintServers']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printServers:batchCreatePrintServers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1
            >['chrome']['printServers:batchCreatePrintServers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printServers:batchCreatePrintServers']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printServers:batchCreatePrintServers']['post']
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
                typeof client.admin.directory.v1
              >['chrome']['printServers:batchCreatePrintServers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.admin.directory.v1
              >['chrome']['printServers:batchCreatePrintServers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory
          .v1(params)
          .chrome['printServers:batchCreatePrintServers'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServersKey() {
  return [
    'admin',
    '/admin/directory/v1/{parent}/chrome/printServers:batchDeletePrintServers',
    'POST',
  ] as const
}

export function usePostAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.admin.directory.v1
        >['chrome']['printServers:batchDeletePrintServers']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1
            >['chrome']['printServers:batchDeletePrintServers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printServers:batchDeletePrintServers']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printServers:batchDeletePrintServers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1
            >['chrome']['printServers:batchDeletePrintServers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printServers:batchDeletePrintServers']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printServers:batchDeletePrintServers']['post']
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
                typeof client.admin.directory.v1
              >['chrome']['printServers:batchDeletePrintServers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.admin.directory.v1
              >['chrome']['printServers:batchDeletePrintServers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory
          .v1(params)
          .chrome['printServers:batchDeletePrintServers'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1ParentChromePrintersKey(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/{parent}/chrome/printers', params, keyArgs] as const
}

export function useGetAdminDirectoryV1ParentChromePrinters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1ParentChromePrintersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory
          .v1(params)
          .chrome.printers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1ParentChromePrinters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1ParentChromePrintersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory
          .v1(params)
          .chrome.printers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1ParentChromePrintersKey() {
  return ['admin', '/admin/directory/v1/{parent}/chrome/printers', 'POST'] as const
}

export function usePostAdminDirectoryV1ParentChromePrinters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1ParentChromePrintersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']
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
              ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory
          .v1(params)
          .chrome.printers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDirectoryV1ParentChromePrintersBatchCreatePrintersKey() {
  return [
    'admin',
    '/admin/directory/v1/{parent}/chrome/printers:batchCreatePrinters',
    'POST',
  ] as const
}

export function usePostAdminDirectoryV1ParentChromePrintersBatchCreatePrinters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.admin.directory.v1
        >['chrome']['printers:batchCreatePrinters']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1
            >['chrome']['printers:batchCreatePrinters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printers:batchCreatePrinters']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printers:batchCreatePrinters']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1ParentChromePrintersBatchCreatePrintersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1
            >['chrome']['printers:batchCreatePrinters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printers:batchCreatePrinters']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printers:batchCreatePrinters']['post']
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
                typeof client.admin.directory.v1
              >['chrome']['printers:batchCreatePrinters']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.admin.directory.v1
              >['chrome']['printers:batchCreatePrinters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory
          .v1(params)
          .chrome['printers:batchCreatePrinters'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDirectoryV1ParentChromePrintersBatchDeletePrintersKey() {
  return [
    'admin',
    '/admin/directory/v1/{parent}/chrome/printers:batchDeletePrinters',
    'POST',
  ] as const
}

export function usePostAdminDirectoryV1ParentChromePrintersBatchDeletePrinters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.admin.directory.v1
        >['chrome']['printers:batchDeletePrinters']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1
            >['chrome']['printers:batchDeletePrinters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printers:batchDeletePrinters']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printers:batchDeletePrinters']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1ParentChromePrintersBatchDeletePrintersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1
            >['chrome']['printers:batchDeletePrinters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printers:batchDeletePrinters']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.admin.directory.v1
          >['chrome']['printers:batchDeletePrinters']['post']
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
                typeof client.admin.directory.v1
              >['chrome']['printers:batchDeletePrinters']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.admin.directory.v1
              >['chrome']['printers:batchDeletePrinters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory
          .v1(params)
          .chrome['printers:batchDeletePrinters'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminDirectoryV1ParentChromePrintersListPrinterModelsKey(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1>['chrome']['printers:listPrinterModels']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/{parent}/chrome/printers:listPrinterModels',
    params,
    keyArgs,
  ] as const
}

export function useGetAdminDirectoryV1ParentChromePrintersListPrinterModels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1>['chrome']['printers:listPrinterModels']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1
            >['chrome']['printers:listPrinterModels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1>['chrome']['printers:listPrinterModels']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1ParentChromePrintersListPrinterModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1
            >['chrome']['printers:listPrinterModels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory
          .v1(params)
          .chrome['printers:listPrinterModels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminDirectoryV1ParentChromePrintersListPrinterModels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1>['chrome']['printers:listPrinterModels']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1
            >['chrome']['printers:listPrinterModels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1>['chrome']['printers:listPrinterModels']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminDirectoryV1ParentChromePrintersListPrinterModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.admin.directory.v1
            >['chrome']['printers:listPrinterModels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.directory
          .v1(params)
          .chrome['printers:listPrinterModels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminDirectoryV1ChannelsStopKey() {
  return ['admin', '/admin/directory_v1/channels/stop', 'POST'] as const
}

export function usePostAdminDirectoryV1ChannelsStop<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.directory_v1.channels.stop.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.directory_v1.channels.stop.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.directory_v1.channels.stop.post>[0]
      options?: Parameters<typeof client.admin.directory_v1.channels.stop.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDirectoryV1ChannelsStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.directory_v1.channels.stop.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.directory_v1.channels.stop.post>[0]
        options?: Parameters<typeof client.admin.directory_v1.channels.stop.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.directory_v1.channels.stop.post>[0]
            options?: Parameters<typeof client.admin.directory_v1.channels.stop.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.directory_v1.channels.stop.post(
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
