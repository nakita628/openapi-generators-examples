import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getAdminKey() {
  return ['admin'] as const
}

export function getAdminDirectoryV1CustomerCustomerIdDevicesChromeosQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerIdDevicesChromeosQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesChromeosQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerIdDevicesChromeosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .devices.chromeos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerIdDevicesChromeos<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesChromeosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdDevicesChromeosQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerIdDevicesChromeos<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesChromeosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdDevicesChromeosQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOuMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos/moveDevicesToOu',
    'POST',
  ] as const
}

export function getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOuMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.customer>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOuMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .devices.chromeos.moveDevicesToOu.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOuMutationOptions<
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

export function getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .devices.chromeos(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}',
    'PUT',
  ] as const
}

export function getPutAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .devices.chromeos(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}',
    'PATCH',
  ] as const
}

export function getPatchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .devices.chromeos(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdQueryOptions<
  TData = Extract<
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
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
      >['commands']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdQueryKey
    >
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .devices.chromeos(params2)
        .commands(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandId<
  TData = Extract<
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
        >['commands']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandId<
  TData = Extract<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
        >['commands']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdActionMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos/{resourceId}/action',
    'POST',
  ] as const
}

export function getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdActionMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .devices.chromeos(params2)
        .action.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdActionMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatusMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos:batchChangeStatus',
    'POST',
  ] as const
}

export function getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatusMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.customer>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .devices['chromeos:batchChangeStatus'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatusMutationOptions<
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

export function getAdminDirectoryV1CustomerCustomerIdDevicesMobileQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerIdDevicesMobileQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesMobileQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerIdDevicesMobileQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .devices.mobile.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerIdDevicesMobile<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesMobileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdDevicesMobileQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerIdDevicesMobile<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesMobileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdDevicesMobileQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .devices.mobile(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/mobile/{resourceId}',
    'DELETE',
  ] as const
}

export function getDeleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .devices.mobile(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdActionMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/mobile/{resourceId}/action',
    'POST',
  ] as const
}

export function getPostAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdActionMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .devices.mobile(params2)
        .action.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdActionMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1CustomerCustomerIdOrgunitsQueryKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/customer/{customerId}/orgunits', params, keyArgs] as const
}

export function getAdminDirectoryV1CustomerCustomerIdOrgunitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdOrgunitsQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerIdOrgunitsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .orgunits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerIdOrgunits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdOrgunitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdOrgunitsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerIdOrgunits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdOrgunitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdOrgunitsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1CustomerCustomerIdOrgunitsMutationKey() {
  return ['admin', '/admin/directory/v1/customer/{customerId}/orgunits', 'POST'] as const
}

export function getPostAdminDirectoryV1CustomerCustomerIdOrgunitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1CustomerCustomerIdOrgunitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .orgunits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1CustomerCustomerIdOrgunits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1CustomerCustomerIdOrgunitsMutationOptions<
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

export function getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .orgunits(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
    'PUT',
  ] as const
}

export function getPutAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .orgunits(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
    'DELETE',
  ] as const
}

export function getDeleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .orgunits(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['orgunits']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
    'PATCH',
  ] as const
}

export function getPatchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .orgunits(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1CustomerCustomerIdSchemasQueryKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
) {
  return ['admin', '/admin/directory/v1/customer/{customerId}/schemas', params] as const
}

export function getAdminDirectoryV1CustomerCustomerIdSchemasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdSchemasQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerIdSchemasQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .schemas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerIdSchemas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdSchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdSchemasQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerIdSchemas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdSchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdSchemasQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1CustomerCustomerIdSchemasMutationKey() {
  return ['admin', '/admin/directory/v1/customer/{customerId}/schemas', 'POST'] as const
}

export function getPostAdminDirectoryV1CustomerCustomerIdSchemasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1CustomerCustomerIdSchemasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .schemas.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1CustomerCustomerIdSchemas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['schemas']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1CustomerCustomerIdSchemasMutationOptions<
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

export function getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .schemas(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyMutationKey() {
  return ['admin', '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}', 'PUT'] as const
}

export function getPutAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .schemas(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}',
    'DELETE',
  ] as const
}

export function getDeleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .schemas(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}',
    'PATCH',
  ] as const
}

export function getPatchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .schemas(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1CustomerCustomerDomainaliasesQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerDomainaliasesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainaliasesQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerDomainaliasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .domainaliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerDomainaliases<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainaliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerDomainaliasesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerDomainaliases<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainaliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerDomainaliasesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1CustomerCustomerDomainaliasesMutationKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/domainaliases', 'POST'] as const
}

export function getPostAdminDirectoryV1CustomerCustomerDomainaliasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1CustomerCustomerDomainaliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .domainaliases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1CustomerCustomerDomainaliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1CustomerCustomerDomainaliasesMutationOptions<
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

export function getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .domainaliases(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/domainaliases/{domainAliasName}',
    'DELETE',
  ] as const
}

export function getDeleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>[0],
) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .domainaliases(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1CustomerCustomerDomainsQueryKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
) {
  return ['admin', '/admin/directory/v1/customer/{customer}/domains', params] as const
}

export function getAdminDirectoryV1CustomerCustomerDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainsQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerDomainsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerDomainsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerDomainsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1CustomerCustomerDomainsMutationKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/domains', 'POST'] as const
}

export function getPostAdminDirectoryV1CustomerCustomerDomainsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1CustomerCustomerDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1CustomerCustomerDomains<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['domains']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1CustomerCustomerDomainsMutationOptions<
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

export function getAdminDirectoryV1CustomerCustomerDomainsDomainNameQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerDomainsDomainNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainsDomainNameQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerDomainsDomainNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .domains(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerDomainsDomainName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainsDomainNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerDomainsDomainNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerDomainsDomainName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainsDomainNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerDomainsDomainNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAdminDirectoryV1CustomerCustomerDomainsDomainNameMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/domains/{domainName}',
    'DELETE',
  ] as const
}

export function getDeleteAdminDirectoryV1CustomerCustomerDomainsDomainNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1CustomerCustomerDomainsDomainNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .domains(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteAdminDirectoryV1CustomerCustomerDomainsDomainNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1CustomerCustomerResourcesBuildingsQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerResourcesBuildingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesBuildingsQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerResourcesBuildingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.buildings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerResourcesBuildings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesBuildingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerResourcesBuildingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerResourcesBuildings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesBuildingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerResourcesBuildingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1CustomerCustomerResourcesBuildingsMutationKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/resources/buildings', 'POST'] as const
}

export function getPostAdminDirectoryV1CustomerCustomerResourcesBuildingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1CustomerCustomerResourcesBuildingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.buildings.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.admin.directory.v1.customer
              >['resources']['buildings']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1CustomerCustomerResourcesBuildingsMutationOptions<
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

export function getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.buildings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
    'PUT',
  ] as const
}

export function getPutAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.buildings(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
    'DELETE',
  ] as const
}

export function getDeleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.buildings(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
    'PATCH',
  ] as const
}

export function getPatchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.buildings(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1CustomerCustomerResourcesCalendarsQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerResourcesCalendarsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesCalendarsQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerResourcesCalendarsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.calendars.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerResourcesCalendars<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesCalendarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerResourcesCalendarsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerResourcesCalendars<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesCalendarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerResourcesCalendarsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1CustomerCustomerResourcesCalendarsMutationKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/resources/calendars', 'POST'] as const
}

export function getPostAdminDirectoryV1CustomerCustomerResourcesCalendarsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1CustomerCustomerResourcesCalendarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.calendars.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.admin.directory.v1.customer
              >['resources']['calendars']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1CustomerCustomerResourcesCalendarsMutationOptions<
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

export function getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdQueryKey
    >
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.calendars(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
    'PUT',
  ] as const
}

export function getPutAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.calendars(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
    'DELETE',
  ] as const
}

export function getDeleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.calendars(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
    'PATCH',
  ] as const
}

export function getPatchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.calendars(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1CustomerCustomerResourcesFeaturesQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerResourcesFeaturesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesFeaturesQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerResourcesFeaturesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerResourcesFeatures<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerResourcesFeaturesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerResourcesFeatures<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerResourcesFeaturesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1CustomerCustomerResourcesFeaturesMutationKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/resources/features', 'POST'] as const
}

export function getPostAdminDirectoryV1CustomerCustomerResourcesFeaturesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1CustomerCustomerResourcesFeaturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.features.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1CustomerCustomerResourcesFeaturesMutationOptions<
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

export function getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.features(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
    'PUT',
  ] as const
}

export function getPutAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.features(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
    'DELETE',
  ] as const
}

export function getDeleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.features(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
    'PATCH',
  ] as const
}

export function getPatchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.features(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRenameMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/features/{oldName}/rename',
    'POST',
  ] as const
}

export function getPostAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRenameMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .resources.features(params2)
        .rename.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRenameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1CustomerCustomerRoleassignmentsQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerRoleassignmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerRoleassignmentsQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerRoleassignmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .roleassignments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerRoleassignments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerRoleassignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerRoleassignmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerRoleassignments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerRoleassignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerRoleassignmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1CustomerCustomerRoleassignmentsMutationKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/roleassignments', 'POST'] as const
}

export function getPostAdminDirectoryV1CustomerCustomerRoleassignmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1CustomerCustomerRoleassignmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .roleassignments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1CustomerCustomerRoleassignments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1CustomerCustomerRoleassignmentsMutationOptions<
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

export function getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .roleassignments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/roleassignments/{roleAssignmentId}',
    'DELETE',
  ] as const
}

export function getDeleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .roleassignments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1CustomerCustomerRolesQueryKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/customer/{customer}/roles', params, keyArgs] as const
}

export function getAdminDirectoryV1CustomerCustomerRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerRolesQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerRolesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1CustomerCustomerRolesMutationKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/roles', 'POST'] as const
}

export function getPostAdminDirectoryV1CustomerCustomerRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1CustomerCustomerRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1CustomerCustomerRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.customer>['roles']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1CustomerCustomerRolesMutationOptions<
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

export function getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesQueryKey(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
) {
  return ['admin', '/admin/directory/v1/customer/{customer}/roles/ALL/privileges', params] as const
}

export function getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['roles']['ALL']['privileges']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['roles']['ALL']['privileges']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.customer>['roles']['ALL']['privileges']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .roles.ALL.privileges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerRolesALLPrivileges<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['roles']['ALL']['privileges']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['roles']['ALL']['privileges']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerRolesALLPrivileges<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['roles']['ALL']['privileges']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.customer>['roles']['ALL']['privileges']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1CustomerCustomerRolesRoleIdQueryKey(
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

export function getAdminDirectoryV1CustomerCustomerRolesRoleIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomerCustomerRolesRoleIdQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomerCustomerRolesRoleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .roles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomerCustomerRolesRoleId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerRolesRoleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomerCustomerRolesRoleId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomerCustomerRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomerCustomerRolesRoleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdminDirectoryV1CustomerCustomerRolesRoleIdMutationKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/roles/{roleId}', 'PUT'] as const
}

export function getPutAdminDirectoryV1CustomerCustomerRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminDirectoryV1CustomerCustomerRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .roles(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminDirectoryV1CustomerCustomerRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminDirectoryV1CustomerCustomerRolesRoleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAdminDirectoryV1CustomerCustomerRolesRoleIdMutationKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/roles/{roleId}', 'DELETE'] as const
}

export function getDeleteAdminDirectoryV1CustomerCustomerRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1CustomerCustomerRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .roles(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminDirectoryV1CustomerCustomerRolesRoleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAdminDirectoryV1CustomerCustomerRolesRoleIdMutationKey() {
  return ['admin', '/admin/directory/v1/customer/{customer}/roles/{roleId}', 'PATCH'] as const
}

export function getPatchAdminDirectoryV1CustomerCustomerRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminDirectoryV1CustomerCustomerRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .customer(params)
        .roles(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customer>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdminDirectoryV1CustomerCustomerRolesRoleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1CustomersCustomerKeyQueryKey(
  params: Parameters<typeof client.admin.directory.v1.customers>[0],
) {
  return ['admin', '/admin/directory/v1/customers/{customerKey}', params] as const
}

export function getAdminDirectoryV1CustomersCustomerKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customers>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1CustomersCustomerKeyQueryKey>
  >({
    queryKey: getAdminDirectoryV1CustomersCustomerKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .customers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1CustomersCustomerKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomersCustomerKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1CustomersCustomerKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1CustomersCustomerKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1CustomersCustomerKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1CustomersCustomerKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdminDirectoryV1CustomersCustomerKeyMutationKey() {
  return ['admin', '/admin/directory/v1/customers/{customerKey}', 'PUT'] as const
}

export function getPutAdminDirectoryV1CustomersCustomerKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminDirectoryV1CustomersCustomerKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1.customers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminDirectoryV1CustomersCustomerKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminDirectoryV1CustomersCustomerKeyMutationOptions<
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

export function getPatchAdminDirectoryV1CustomersCustomerKeyMutationKey() {
  return ['admin', '/admin/directory/v1/customers/{customerKey}', 'PATCH'] as const
}

export function getPatchAdminDirectoryV1CustomersCustomerKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminDirectoryV1CustomersCustomerKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1.customers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdminDirectoryV1CustomersCustomerKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdminDirectoryV1CustomersCustomerKeyMutationOptions<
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

export function getAdminDirectoryV1GroupsQueryKey(
  options?: Parameters<typeof client.admin.directory.v1.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/groups', keyArgs] as const
}

export function getAdminDirectoryV1GroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.directory.v1.groups.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1GroupsQueryKey>
  >({
    queryKey: getAdminDirectoryV1GroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1Groups<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1GroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.directory.v1.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminDirectoryV1GroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1Groups<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1GroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.directory.v1.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminDirectoryV1GroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminDirectoryV1GroupsMutationKey() {
  return ['admin', '/admin/directory/v1/groups', 'POST'] as const
}

export function getPostAdminDirectoryV1GroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.directory.v1.groups.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.directory.v1.groups.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.directory.v1.groups.post>[0]
      options?: Parameters<typeof client.admin.directory.v1.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1GroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1Groups<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.directory.v1.groups.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.directory.v1.groups.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.directory.v1.groups.post>[0]
          options?: Parameters<typeof client.admin.directory.v1.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1GroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1GroupsGroupKeyQueryKey(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
) {
  return ['admin', '/admin/directory/v1/groups/{groupKey}', params] as const
}

export function getAdminDirectoryV1GroupsGroupKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyQueryKey>
  >({
    queryKey: getAdminDirectoryV1GroupsGroupKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1GroupsGroupKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1GroupsGroupKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1GroupsGroupKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1GroupsGroupKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdminDirectoryV1GroupsGroupKeyMutationKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}', 'PUT'] as const
}

export function getPutAdminDirectoryV1GroupsGroupKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminDirectoryV1GroupsGroupKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1.groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminDirectoryV1GroupsGroupKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['put']>[0]
          options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminDirectoryV1GroupsGroupKeyMutationOptions<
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

export function getDeleteAdminDirectoryV1GroupsGroupKeyMutationKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}', 'DELETE'] as const
}

export function getDeleteAdminDirectoryV1GroupsGroupKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1GroupsGroupKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminDirectoryV1GroupsGroupKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminDirectoryV1GroupsGroupKeyMutationOptions<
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

export function getPatchAdminDirectoryV1GroupsGroupKeyMutationKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}', 'PATCH'] as const
}

export function getPatchAdminDirectoryV1GroupsGroupKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminDirectoryV1GroupsGroupKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1.groups(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdminDirectoryV1GroupsGroupKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdminDirectoryV1GroupsGroupKeyMutationOptions<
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

export function getAdminDirectoryV1GroupsGroupKeyAliasesQueryKey(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
) {
  return ['admin', '/admin/directory/v1/groups/{groupKey}/aliases', params] as const
}

export function getAdminDirectoryV1GroupsGroupKeyAliasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyAliasesQueryKey>
  >({
    queryKey: getAdminDirectoryV1GroupsGroupKeyAliasesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .groups(params)
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1GroupsGroupKeyAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1GroupsGroupKeyAliasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1GroupsGroupKeyAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1GroupsGroupKeyAliasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1GroupsGroupKeyAliasesMutationKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}/aliases', 'POST'] as const
}

export function getPostAdminDirectoryV1GroupsGroupKeyAliasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1GroupsGroupKeyAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .groups(params)
        .aliases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1GroupsGroupKeyAliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.groups>['aliases']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1GroupsGroupKeyAliasesMutationOptions<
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

export function getDeleteAdminDirectoryV1GroupsGroupKeyAliasesAliasMutationKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}/aliases/{alias}', 'DELETE'] as const
}

export function getDeleteAdminDirectoryV1GroupsGroupKeyAliasesAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1GroupsGroupKeyAliasesAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .groups(params)
        .aliases(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminDirectoryV1GroupsGroupKeyAliasesAliasMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyQueryKey(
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

export function getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyQueryKey>
  >({
    queryKey: getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .groups(params)
        .hasMember(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1GroupsGroupKeyHasMemberMemberKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1GroupsGroupKeyHasMemberMemberKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1GroupsGroupKeyMembersQueryKey(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/groups/{groupKey}/members', params, keyArgs] as const
}

export function getAdminDirectoryV1GroupsGroupKeyMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyMembersQueryKey>
  >({
    queryKey: getAdminDirectoryV1GroupsGroupKeyMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .groups(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1GroupsGroupKeyMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1GroupsGroupKeyMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1GroupsGroupKeyMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1GroupsGroupKeyMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1GroupsGroupKeyMembersMutationKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}/members', 'POST'] as const
}

export function getPostAdminDirectoryV1GroupsGroupKeyMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.groups>['members']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1GroupsGroupKeyMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .groups(params)
        .members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1GroupsGroupKeyMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.groups>['members']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.groups>['members']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1GroupsGroupKeyMembersMutationOptions<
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

export function getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyQueryKey(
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

export function getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyQueryKey>
  >({
    queryKey: getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .groups(params)
        .members(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1GroupsGroupKeyMembersMemberKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1GroupsGroupKeyMembersMemberKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdminDirectoryV1GroupsGroupKeyMembersMemberKeyMutationKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}/members/{memberKey}', 'PUT'] as const
}

export function getPutAdminDirectoryV1GroupsGroupKeyMembersMemberKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminDirectoryV1GroupsGroupKeyMembersMemberKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .groups(params)
        .members(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminDirectoryV1GroupsGroupKeyMembersMemberKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminDirectoryV1GroupsGroupKeyMembersMemberKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAdminDirectoryV1GroupsGroupKeyMembersMemberKeyMutationKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}/members/{memberKey}', 'DELETE'] as const
}

export function getDeleteAdminDirectoryV1GroupsGroupKeyMembersMemberKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1GroupsGroupKeyMembersMemberKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .groups(params)
        .members(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminDirectoryV1GroupsGroupKeyMembersMemberKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAdminDirectoryV1GroupsGroupKeyMembersMemberKeyMutationKey() {
  return ['admin', '/admin/directory/v1/groups/{groupKey}/members/{memberKey}', 'PATCH'] as const
}

export function getPatchAdminDirectoryV1GroupsGroupKeyMembersMemberKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminDirectoryV1GroupsGroupKeyMembersMemberKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .groups(params)
        .members(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdminDirectoryV1GroupsGroupKeyMembersMemberKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1UsersQueryKey(
  options?: Parameters<typeof client.admin.directory.v1.users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/users', keyArgs] as const
}

export function getAdminDirectoryV1UsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.directory.v1.users.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1UsersQueryKey>
  >({
    queryKey: getAdminDirectoryV1UsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1Users<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.directory.v1.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminDirectoryV1UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1Users<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.directory.v1.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminDirectoryV1UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminDirectoryV1UsersMutationKey() {
  return ['admin', '/admin/directory/v1/users', 'POST'] as const
}

export function getPostAdminDirectoryV1UsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.directory.v1.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.directory.v1.users.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.directory.v1.users.post>[0]
      options?: Parameters<typeof client.admin.directory.v1.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1UsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.directory.v1.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.directory.v1.users.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.directory.v1.users.post>[0]
          options?: Parameters<typeof client.admin.directory.v1.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1UsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1UsersWatchMutationKey() {
  return ['admin', '/admin/directory/v1/users/watch', 'POST'] as const
}

export function getPostAdminDirectoryV1UsersWatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.directory.v1.users.watch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.directory.v1.users.watch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.directory.v1.users.watch.post>[0]
      options?: Parameters<typeof client.admin.directory.v1.users.watch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1UsersWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1.users.watch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1UsersWatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.directory.v1.users.watch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.directory.v1.users.watch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.directory.v1.users.watch.post>[0]
          options?: Parameters<typeof client.admin.directory.v1.users.watch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1UsersWatchMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1UsersUserKeyQueryKey(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/users/{userKey}', params, keyArgs] as const
}

export function getAdminDirectoryV1UsersUserKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1UsersUserKeyQueryKey>
  >({
    queryKey: getAdminDirectoryV1UsersUserKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1UsersUserKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1UsersUserKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdminDirectoryV1UsersUserKeyMutationKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}', 'PUT'] as const
}

export function getPutAdminDirectoryV1UsersUserKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminDirectoryV1UsersUserKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminDirectoryV1UsersUserKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['put']>[0]
          options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminDirectoryV1UsersUserKeyMutationOptions<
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

export function getDeleteAdminDirectoryV1UsersUserKeyMutationKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}', 'DELETE'] as const
}

export function getDeleteAdminDirectoryV1UsersUserKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1UsersUserKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminDirectoryV1UsersUserKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminDirectoryV1UsersUserKeyMutationOptions<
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

export function getPatchAdminDirectoryV1UsersUserKeyMutationKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}', 'PATCH'] as const
}

export function getPatchAdminDirectoryV1UsersUserKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminDirectoryV1UsersUserKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdminDirectoryV1UsersUserKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdminDirectoryV1UsersUserKeyMutationOptions<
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

export function getAdminDirectoryV1UsersUserKeyAliasesQueryKey(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/users/{userKey}/aliases', params, keyArgs] as const
}

export function getAdminDirectoryV1UsersUserKeyAliasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1UsersUserKeyAliasesQueryKey>
  >({
    queryKey: getAdminDirectoryV1UsersUserKeyAliasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1UsersUserKeyAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyAliasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1UsersUserKeyAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyAliasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1UsersUserKeyAliasesMutationKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/aliases', 'POST'] as const
}

export function getPostAdminDirectoryV1UsersUserKeyAliasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1UsersUserKeyAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .aliases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1UsersUserKeyAliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1UsersUserKeyAliasesMutationOptions<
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

export function getPostAdminDirectoryV1UsersUserKeyAliasesWatchMutationKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/aliases/watch', 'POST'] as const
}

export function getPostAdminDirectoryV1UsersUserKeyAliasesWatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1UsersUserKeyAliasesWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .aliases.watch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1UsersUserKeyAliasesWatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.users>['aliases']['watch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1UsersUserKeyAliasesWatchMutationOptions<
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

export function getDeleteAdminDirectoryV1UsersUserKeyAliasesAliasMutationKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/aliases/{alias}', 'DELETE'] as const
}

export function getDeleteAdminDirectoryV1UsersUserKeyAliasesAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1UsersUserKeyAliasesAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .aliases(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminDirectoryV1UsersUserKeyAliasesAliasMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1UsersUserKeyAspsQueryKey(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
) {
  return ['admin', '/admin/directory/v1/users/{userKey}/asps', params] as const
}

export function getAdminDirectoryV1UsersUserKeyAspsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1UsersUserKeyAspsQueryKey>
  >({
    queryKey: getAdminDirectoryV1UsersUserKeyAspsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .asps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1UsersUserKeyAsps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyAspsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyAspsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1UsersUserKeyAsps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyAspsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyAspsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1UsersUserKeyAspsCodeIdQueryKey(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']>[0],
) {
  return ['admin', '/admin/directory/v1/users/{userKey}/asps/{codeId}', params, params2] as const
}

export function getAdminDirectoryV1UsersUserKeyAspsCodeIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1UsersUserKeyAspsCodeIdQueryKey>
  >({
    queryKey: getAdminDirectoryV1UsersUserKeyAspsCodeIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .asps(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1UsersUserKeyAspsCodeId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyAspsCodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyAspsCodeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1UsersUserKeyAspsCodeId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyAspsCodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyAspsCodeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAdminDirectoryV1UsersUserKeyAspsCodeIdMutationKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/asps/{codeId}', 'DELETE'] as const
}

export function getDeleteAdminDirectoryV1UsersUserKeyAspsCodeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1UsersUserKeyAspsCodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .asps(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminDirectoryV1UsersUserKeyAspsCodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminDirectoryV1UsersUserKeyAspsCodeIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1UsersUserKeyMakeAdminMutationKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/makeAdmin', 'POST'] as const
}

export function getPostAdminDirectoryV1UsersUserKeyMakeAdminMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1UsersUserKeyMakeAdminMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .makeAdmin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1UsersUserKeyMakeAdmin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.users>['makeAdmin']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1UsersUserKeyMakeAdminMutationOptions<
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

export function getAdminDirectoryV1UsersUserKeyPhotosThumbnailQueryKey(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
) {
  return ['admin', '/admin/directory/v1/users/{userKey}/photos/thumbnail', params] as const
}

export function getAdminDirectoryV1UsersUserKeyPhotosThumbnailQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1UsersUserKeyPhotosThumbnailQueryKey>
  >({
    queryKey: getAdminDirectoryV1UsersUserKeyPhotosThumbnailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .photos.thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1UsersUserKeyPhotosThumbnail<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyPhotosThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyPhotosThumbnailQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1UsersUserKeyPhotosThumbnail<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyPhotosThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyPhotosThumbnailQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdminDirectoryV1UsersUserKeyPhotosThumbnailMutationKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/photos/thumbnail', 'PUT'] as const
}

export function getPutAdminDirectoryV1UsersUserKeyPhotosThumbnailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminDirectoryV1UsersUserKeyPhotosThumbnailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .photos.thumbnail.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminDirectoryV1UsersUserKeyPhotosThumbnail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminDirectoryV1UsersUserKeyPhotosThumbnailMutationOptions<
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

export function getDeleteAdminDirectoryV1UsersUserKeyPhotosThumbnailMutationKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/photos/thumbnail', 'DELETE'] as const
}

export function getDeleteAdminDirectoryV1UsersUserKeyPhotosThumbnailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1UsersUserKeyPhotosThumbnailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .photos.thumbnail.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminDirectoryV1UsersUserKeyPhotosThumbnailMutationOptions<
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

export function getPatchAdminDirectoryV1UsersUserKeyPhotosThumbnailMutationKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/photos/thumbnail', 'PATCH'] as const
}

export function getPatchAdminDirectoryV1UsersUserKeyPhotosThumbnailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminDirectoryV1UsersUserKeyPhotosThumbnailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .photos.thumbnail.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdminDirectoryV1UsersUserKeyPhotosThumbnail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdminDirectoryV1UsersUserKeyPhotosThumbnailMutationOptions<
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

export function getPostAdminDirectoryV1UsersUserKeySignOutMutationKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/signOut', 'POST'] as const
}

export function getPostAdminDirectoryV1UsersUserKeySignOutMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1UsersUserKeySignOutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .signOut.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1UsersUserKeySignOut<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.users>['signOut']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1UsersUserKeySignOutMutationOptions<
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

export function getAdminDirectoryV1UsersUserKeyTokensQueryKey(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
) {
  return ['admin', '/admin/directory/v1/users/{userKey}/tokens', params] as const
}

export function getAdminDirectoryV1UsersUserKeyTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1UsersUserKeyTokensQueryKey>
  >({
    queryKey: getAdminDirectoryV1UsersUserKeyTokensQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .tokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1UsersUserKeyTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyTokensQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1UsersUserKeyTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyTokensQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1UsersUserKeyTokensClientIdQueryKey(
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

export function getAdminDirectoryV1UsersUserKeyTokensClientIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1UsersUserKeyTokensClientIdQueryKey>
  >({
    queryKey: getAdminDirectoryV1UsersUserKeyTokensClientIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .tokens(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1UsersUserKeyTokensClientId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyTokensClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyTokensClientIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1UsersUserKeyTokensClientId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyTokensClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyTokensClientIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAdminDirectoryV1UsersUserKeyTokensClientIdMutationKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/tokens/{clientId}', 'DELETE'] as const
}

export function getDeleteAdminDirectoryV1UsersUserKeyTokensClientIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1UsersUserKeyTokensClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .tokens(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminDirectoryV1UsersUserKeyTokensClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminDirectoryV1UsersUserKeyTokensClientIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOffMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/users/{userKey}/twoStepVerification/turnOff',
    'POST',
  ] as const
}

export function getPostAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOffMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.users>['twoStepVerification']['turnOff']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.users>[0]) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<typeof client.admin.directory.v1.users>['twoStepVerification']['turnOff']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.users>['twoStepVerification']['turnOff']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOffMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .twoStepVerification.turnOff.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOffMutationOptions<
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

export function getPostAdminDirectoryV1UsersUserKeyUndeleteMutationKey() {
  return ['admin', '/admin/directory/v1/users/{userKey}/undelete', 'POST'] as const
}

export function getPostAdminDirectoryV1UsersUserKeyUndeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1UsersUserKeyUndeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .undelete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1UsersUserKeyUndelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1.users>['undelete']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1UsersUserKeyUndeleteMutationOptions<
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

export function getAdminDirectoryV1UsersUserKeyVerificationCodesQueryKey(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
) {
  return ['admin', '/admin/directory/v1/users/{userKey}/verificationCodes', params] as const
}

export function getAdminDirectoryV1UsersUserKeyVerificationCodesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1UsersUserKeyVerificationCodesQueryKey>
  >({
    queryKey: getAdminDirectoryV1UsersUserKeyVerificationCodesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .verificationCodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1UsersUserKeyVerificationCodes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyVerificationCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyVerificationCodesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1UsersUserKeyVerificationCodes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1UsersUserKeyVerificationCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1UsersUserKeyVerificationCodesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1UsersUserKeyVerificationCodesGenerateMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/users/{userKey}/verificationCodes/generate',
    'POST',
  ] as const
}

export function getPostAdminDirectoryV1UsersUserKeyVerificationCodesGenerateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['generate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.users>[0]) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['generate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['generate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1UsersUserKeyVerificationCodesGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .verificationCodes.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAdminDirectoryV1UsersUserKeyVerificationCodesGenerateMutationOptions<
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

export function getPostAdminDirectoryV1UsersUserKeyVerificationCodesInvalidateMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/users/{userKey}/verificationCodes/invalidate',
    'POST',
  ] as const
}

export function getPostAdminDirectoryV1UsersUserKeyVerificationCodesInvalidateMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1.users>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1UsersUserKeyVerificationCodesInvalidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1
        .users(params)
        .verificationCodes.invalidate.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAdminDirectoryV1UsersUserKeyVerificationCodesInvalidateMutationOptions<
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

export function getAdminDirectoryV1NameQueryKey(
  params: Parameters<typeof client.admin.directory.v1>[0],
) {
  return ['admin', '/admin/directory/v1/{name}', params] as const
}

export function getAdminDirectoryV1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: Parameters<ReturnType<typeof client.admin.directory.v1>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1NameQueryKey>
  >({
    queryKey: getAdminDirectoryV1NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory
        .v1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1NameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.directory.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1NameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAdminDirectoryV1NameMutationKey() {
  return ['admin', '/admin/directory/v1/{name}', 'DELETE'] as const
}

export function getDeleteAdminDirectoryV1NameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.directory.v1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.directory.v1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDirectoryV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminDirectoryV1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.directory.v1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.directory.v1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminDirectoryV1NameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAdminDirectoryV1NameMutationKey() {
  return ['admin', '/admin/directory/v1/{name}', 'PATCH'] as const
}

export function getPatchAdminDirectoryV1NameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.directory.v1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.admin.directory.v1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminDirectoryV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory.v1(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdminDirectoryV1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.directory.v1>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.admin.directory.v1>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdminDirectoryV1NameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminDirectoryV1ParentChromePrintServersQueryKey(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/{parent}/chrome/printServers', params, keyArgs] as const
}

export function getAdminDirectoryV1ParentChromePrintServersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1ParentChromePrintServersQueryKey>
  >({
    queryKey: getAdminDirectoryV1ParentChromePrintServersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory
        .v1(params)
        .chrome.printServers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1ParentChromePrintServers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1ParentChromePrintServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1ParentChromePrintServersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1ParentChromePrintServers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1ParentChromePrintServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1ParentChromePrintServersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1ParentChromePrintServersMutationKey() {
  return ['admin', '/admin/directory/v1/{parent}/chrome/printServers', 'POST'] as const
}

export function getPostAdminDirectoryV1ParentChromePrintServersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1ParentChromePrintServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory
        .v1(params)
        .chrome.printServers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1ParentChromePrintServers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1ParentChromePrintServersMutationOptions<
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

export function getPostAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServersMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/{parent}/chrome/printServers:batchCreatePrintServers',
    'POST',
  ] as const
}

export function getPostAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServersMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory
        .v1(params)
        .chrome['printServers:batchCreatePrintServers'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServersMutationOptions<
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

export function getPostAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServersMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/{parent}/chrome/printServers:batchDeletePrintServers',
    'POST',
  ] as const
}

export function getPostAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServersMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory
        .v1(params)
        .chrome['printServers:batchDeletePrintServers'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServersMutationOptions<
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

export function getAdminDirectoryV1ParentChromePrintersQueryKey(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/{parent}/chrome/printers', params, keyArgs] as const
}

export function getAdminDirectoryV1ParentChromePrintersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1ParentChromePrintersQueryKey>
  >({
    queryKey: getAdminDirectoryV1ParentChromePrintersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory
        .v1(params)
        .chrome.printers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1ParentChromePrinters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1ParentChromePrintersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1ParentChromePrintersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1ParentChromePrinters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1ParentChromePrintersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1ParentChromePrintersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1ParentChromePrintersMutationKey() {
  return ['admin', '/admin/directory/v1/{parent}/chrome/printers', 'POST'] as const
}

export function getPostAdminDirectoryV1ParentChromePrintersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1ParentChromePrintersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory
        .v1(params)
        .chrome.printers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1ParentChromePrinters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1ParentChromePrintersMutationOptions<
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

export function getPostAdminDirectoryV1ParentChromePrintersBatchCreatePrintersMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/{parent}/chrome/printers:batchCreatePrinters',
    'POST',
  ] as const
}

export function getPostAdminDirectoryV1ParentChromePrintersBatchCreatePrintersMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1ParentChromePrintersBatchCreatePrintersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory
        .v1(params)
        .chrome['printers:batchCreatePrinters'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAdminDirectoryV1ParentChromePrintersBatchCreatePrintersMutationOptions<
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

export function getPostAdminDirectoryV1ParentChromePrintersBatchDeletePrintersMutationKey() {
  return [
    'admin',
    '/admin/directory/v1/{parent}/chrome/printers:batchDeletePrinters',
    'POST',
  ] as const
}

export function getPostAdminDirectoryV1ParentChromePrintersBatchDeletePrintersMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.directory.v1>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1ParentChromePrintersBatchDeletePrintersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory
        .v1(params)
        .chrome['printers:batchDeletePrinters'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.directory.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAdminDirectoryV1ParentChromePrintersBatchDeletePrintersMutationOptions<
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

export function getAdminDirectoryV1ParentChromePrintersListPrinterModelsQueryKey(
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

export function getAdminDirectoryV1ParentChromePrintersListPrinterModelsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1>['chrome']['printers:listPrinterModels']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1>['chrome']['printers:listPrinterModels']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getAdminDirectoryV1ParentChromePrintersListPrinterModelsQueryKey>
  >({
    queryKey: getAdminDirectoryV1ParentChromePrintersListPrinterModelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.directory
        .v1(params)
        .chrome['printers:listPrinterModels'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useAdminDirectoryV1ParentChromePrintersListPrinterModels<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1>['chrome']['printers:listPrinterModels']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1ParentChromePrintersListPrinterModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1>['chrome']['printers:listPrinterModels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminDirectoryV1ParentChromePrintersListPrinterModelsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminDirectoryV1ParentChromePrintersListPrinterModels<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1>['chrome']['printers:listPrinterModels']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdminDirectoryV1ParentChromePrintersListPrinterModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.directory.v1>['chrome']['printers:listPrinterModels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminDirectoryV1ParentChromePrintersListPrinterModelsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminDirectoryV1ChannelsStopMutationKey() {
  return ['admin', '/admin/directory_v1/channels/stop', 'POST'] as const
}

export function getPostAdminDirectoryV1ChannelsStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.directory_v1.channels.stop.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.directory_v1.channels.stop.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.directory_v1.channels.stop.post>[0]
      options?: Parameters<typeof client.admin.directory_v1.channels.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDirectoryV1ChannelsStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.directory_v1.channels.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDirectoryV1ChannelsStop<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.directory_v1.channels.stop.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.directory_v1.channels.stop.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.directory_v1.channels.stop.post>[0]
          options?: Parameters<typeof client.admin.directory_v1.channels.stop.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDirectoryV1ChannelsStopMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
