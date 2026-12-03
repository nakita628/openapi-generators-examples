import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getAdminKey() {
  return ['admin'] as const
}

export function getAdminDirectoryV1CustomerCustomerIdDevicesChromeosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerIdDevicesChromeosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerIdDevicesChromeosQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .devices.chromeos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesChromeosQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerIdDevicesChromeosQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .devices.chromeos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>) {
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
        .customer(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .devices.chromeos(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .devices.chromeos(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>[0]
  >,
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
        .customer(toValue(params))
        .devices.chromeos(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>[0]
  >,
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
        .customer(toValue(params))
        .devices.chromeos(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
      >['commands']
    >[0]
  >,
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}/commands/{commandId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
      >['commands']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
      >['commands']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .devices.chromeos(toValue(params2))
        .commands(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']
      >['commands']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .devices.chromeos(toValue(params2))
          .commands(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>[0]
  >,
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
        .customer(toValue(params))
        .devices.chromeos(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['chromeos']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>) {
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
        .customer(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/mobile',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerIdDevicesMobileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerIdDevicesMobileQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .devices.mobile.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesMobileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerIdDevicesMobileQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .devices.mobile.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/devices/mobile/{resourceId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .devices.mobile(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .devices.mobile(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']>[0]
  >,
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
        .customer(toValue(params))
        .devices.mobile(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']>[0]
  >,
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
        .customer(toValue(params))
        .devices.mobile(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['devices']['mobile']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/orgunits',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerIdOrgunitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerIdOrgunitsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .orgunits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdOrgunitsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerIdOrgunitsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .orgunits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>) {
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
        .customer(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0]
  >,
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .orgunits(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .orgunits(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0]
  >,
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
        .customer(toValue(params))
        .orgunits(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0]
  >,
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
        .customer(toValue(params))
        .orgunits(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['orgunits']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['orgunits']
              >['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0]
  >,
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
        .customer(toValue(params))
        .orgunits(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['orgunits']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.admin.directory.v1.customer>['orgunits']
                >['patch']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
) {
  return ['admin', '/admin/directory/v1/customer/{customerId}/schemas', toValue(params)] as const
}

export function getAdminDirectoryV1CustomerCustomerIdSchemasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1CustomerCustomerIdSchemasQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .schemas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdSchemasQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdminDirectoryV1CustomerCustomerIdSchemasQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .schemas.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>) {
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
        .customer(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0]
  >,
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .schemas(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .schemas(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0]
  >,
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
        .customer(toValue(params))
        .schemas(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0]
  >,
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
        .customer(toValue(params))
        .schemas(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.admin.directory.v1.customer>['schemas']
                >['delete']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0]
  >,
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
        .customer(toValue(params))
        .schemas(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['schemas']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.admin.directory.v1.customer>['schemas']
                >['patch']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/domainaliases',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerDomainaliasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerDomainaliasesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .domainaliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainaliasesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerDomainaliasesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .domainaliases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>) {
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
        .customer(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>[0]
  >,
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/domainaliases/{domainAliasName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .domainaliases(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .domainaliases(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>[0]
  >,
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
        .customer(toValue(params))
        .domainaliases(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domainaliases']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
) {
  return ['admin', '/admin/directory/v1/customer/{customer}/domains', toValue(params)] as const
}

export function getAdminDirectoryV1CustomerCustomerDomainsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1CustomerCustomerDomainsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdminDirectoryV1CustomerCustomerDomainsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .domains.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>) {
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
        .customer(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']>[0]
  >,
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/domains/{domainName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerDomainsDomainNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerDomainsDomainNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .domains(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['domains']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerDomainsDomainNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerDomainsDomainNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .domains(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']>[0]
  >,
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
        .customer(toValue(params))
        .domains(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['domains']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.admin.directory.v1.customer>['domains']
                >['delete']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/buildings',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerResourcesBuildingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerResourcesBuildingsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .resources.buildings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.admin.directory.v1.customer
                >['resources']['buildings']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.admin.directory.v1.customer
                >['resources']['buildings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesBuildingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerResourcesBuildingsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .resources.buildings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>) {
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
        .customer(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                typeof client.admin.directory.v1.customer
              >['resources']['buildings']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.admin.directory.v1.customer
              >['resources']['buildings']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']>[0]
  >,
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .resources.buildings(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .resources.buildings(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']>[0]
  >,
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
        .customer(toValue(params))
        .resources.buildings(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']>[0]
  >,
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
        .customer(toValue(params))
        .resources.buildings(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']>[0]
  >,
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
        .customer(toValue(params))
        .resources.buildings(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['buildings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/calendars',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerResourcesCalendarsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerResourcesCalendarsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .resources.calendars.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.admin.directory.v1.customer
                >['resources']['calendars']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.admin.directory.v1.customer
                >['resources']['calendars']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesCalendarsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerResourcesCalendarsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .resources.calendars.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>) {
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
        .customer(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                typeof client.admin.directory.v1.customer
              >['resources']['calendars']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.admin.directory.v1.customer
              >['resources']['calendars']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']>[0]
  >,
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .resources.calendars(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .resources.calendars(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']>[0]
  >,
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
        .customer(toValue(params))
        .resources.calendars(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']>[0]
  >,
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
        .customer(toValue(params))
        .resources.calendars(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']>[0]
  >,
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
        .customer(toValue(params))
        .resources.calendars(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['calendars']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/features',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerResourcesFeaturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerResourcesFeaturesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .resources.features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.admin.directory.v1.customer
                >['resources']['features']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.admin.directory.v1.customer
                >['resources']['features']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesFeaturesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerResourcesFeaturesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .resources.features.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>) {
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
        .customer(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.admin.directory.v1.customer
                >['resources']['features']['post']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']>[0]
  >,
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .resources.features(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .resources.features(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']>[0]
  >,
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
        .customer(toValue(params))
        .resources.features(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']>[0]
  >,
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
        .customer(toValue(params))
        .resources.features(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']>[0]
  >,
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
        .customer(toValue(params))
        .resources.features(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']>[0]
  >,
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
        .customer(toValue(params))
        .resources.features(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['resources']['features']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/roleassignments',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerRoleassignmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerRoleassignmentsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .roleassignments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerRoleassignmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerRoleassignmentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .roleassignments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>) {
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
        .customer(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>[0]
  >,
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/roleassignments/{roleAssignmentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .roleassignments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .roleassignments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>[0]
  >,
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
        .customer(toValue(params))
        .roleassignments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roleassignments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/roles',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1CustomerCustomerRolesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerRolesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerRolesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>) {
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
        .customer(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/roles/ALL/privileges',
    toValue(params),
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.customer>['roles']['ALL']['privileges']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .roles.ALL.privileges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .roles.ALL.privileges.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdminDirectoryV1CustomerCustomerRolesRoleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0]
  >,
) {
  return [
    'admin',
    '/admin/directory/v1/customer/{customer}/roles/{roleId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdminDirectoryV1CustomerCustomerRolesRoleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1CustomerCustomerRolesRoleIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customer(toValue(params))
        .roles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.admin.directory.v1.customer>['roles']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomerCustomerRolesRoleIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1CustomerCustomerRolesRoleIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customer(toValue(params))
          .roles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0]
  >,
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
        .customer(toValue(params))
        .roles(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0]
  >,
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
        .customer(toValue(params))
        .roles(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0]
  >,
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
        .customer(toValue(params))
        .roles(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.customer>['roles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customers>[0]>,
) {
  return ['admin', '/admin/directory/v1/customers/{customerKey}', toValue(params)] as const
}

export function getAdminDirectoryV1CustomersCustomerKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1CustomersCustomerKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1CustomersCustomerKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdminDirectoryV1CustomersCustomerKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customers>[0]>) {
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
      const { data, error } = await client.admin.directory.v1
        .customers(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customers>[0]>) {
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
      const { data, error } = await client.admin.directory.v1
        .customers(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAdminDirectoryV1GroupsQueryOptions(
  options?: Parameters<typeof client.admin.directory.v1.groups.get>[0],
) {
  return {
    queryKey: getAdminDirectoryV1GroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.admin.directory.v1.groups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1GroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.directory.v1.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminDirectoryV1GroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1.groups.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
) {
  return ['admin', '/admin/directory/v1/groups/{groupKey}', toValue(params)] as const
}

export function getAdminDirectoryV1GroupsGroupKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1GroupsGroupKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdminDirectoryV1GroupsGroupKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>) {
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
      const { data, error } = await client.admin.directory.v1
        .groups(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>) {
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
      const { data, error } = await client.admin.directory.v1
        .groups(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>) {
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
      const { data, error } = await client.admin.directory.v1
        .groups(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
) {
  return ['admin', '/admin/directory/v1/groups/{groupKey}/aliases', toValue(params)] as const
}

export function getAdminDirectoryV1GroupsGroupKeyAliasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1GroupsGroupKeyAliasesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .groups(toValue(params))
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['aliases']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyAliasesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdminDirectoryV1GroupsGroupKeyAliasesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .groups(toValue(params))
          .aliases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>) {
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
        .groups(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>[0]
  >,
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
        .groups(toValue(params))
        .aliases(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.groups>['aliases']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>[0]
  >,
) {
  return [
    'admin',
    '/admin/directory/v1/groups/{groupKey}/hasMember/{memberKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .groups(toValue(params))
        .hasMember(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['hasMember']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .groups(toValue(params))
          .hasMember(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdminDirectoryV1GroupsGroupKeyMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/groups/{groupKey}/members',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdminDirectoryV1GroupsGroupKeyMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1GroupsGroupKeyMembersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .groups(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyMembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1GroupsGroupKeyMembersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .groups(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>) {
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
        .groups(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0]
  >,
) {
  return [
    'admin',
    '/admin/directory/v1/groups/{groupKey}/members/{memberKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .groups(toValue(params))
        .members(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.admin.directory.v1.groups>['members']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .groups(toValue(params))
          .members(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0]
  >,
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
        .groups(toValue(params))
        .members(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0]
  >,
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
        .groups(toValue(params))
        .members(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0]
  >,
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
        .groups(toValue(params))
        .members(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.groups>['members']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAdminDirectoryV1UsersQueryOptions(
  options?: Parameters<typeof client.admin.directory.v1.users.get>[0],
) {
  return {
    queryKey: getAdminDirectoryV1UsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.admin.directory.v1.users.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1UsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.directory.v1.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminDirectoryV1UsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1.users.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/users/{userKey}', toValue(params), keyArgs] as const
}

export function getAdminDirectoryV1UsersUserKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1UsersUserKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1UsersUserKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdminDirectoryV1UsersUserKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>) {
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
      const { data, error } = await client.admin.directory.v1
        .users(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>) {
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
      const { data, error } = await client.admin.directory.v1
        .users(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>) {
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
      const { data, error } = await client.admin.directory.v1
        .users(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/directory/v1/users/{userKey}/aliases', toValue(params), keyArgs] as const
}

export function getAdminDirectoryV1UsersUserKeyAliasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1UsersUserKeyAliasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .users(toValue(params))
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1UsersUserKeyAliasesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1UsersUserKeyAliasesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .users(toValue(params))
          .aliases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.directory.v1.users>['aliases']['post']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']>[0]
  >,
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
        .users(toValue(params))
        .aliases(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.users>['aliases']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
) {
  return ['admin', '/admin/directory/v1/users/{userKey}/asps', toValue(params)] as const
}

export function getAdminDirectoryV1UsersUserKeyAspsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1UsersUserKeyAspsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .users(toValue(params))
        .asps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1UsersUserKeyAspsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdminDirectoryV1UsersUserKeyAspsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .users(toValue(params))
          .asps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdminDirectoryV1UsersUserKeyAspsCodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']>[0]
  >,
) {
  return [
    'admin',
    '/admin/directory/v1/users/{userKey}/asps/{codeId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdminDirectoryV1UsersUserKeyAspsCodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1UsersUserKeyAspsCodeIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .users(toValue(params))
        .asps(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.admin.directory.v1.users>['asps']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1UsersUserKeyAspsCodeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdminDirectoryV1UsersUserKeyAspsCodeIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .users(toValue(params))
          .asps(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']>[0]
  >,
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
        .users(toValue(params))
        .asps(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.users>['asps']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
) {
  return ['admin', '/admin/directory/v1/users/{userKey}/photos/thumbnail', toValue(params)] as const
}

export function getAdminDirectoryV1UsersUserKeyPhotosThumbnailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1UsersUserKeyPhotosThumbnailQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .users(toValue(params))
        .photos.thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.users>['photos']['thumbnail']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1UsersUserKeyPhotosThumbnailQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdminDirectoryV1UsersUserKeyPhotosThumbnailQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .users(toValue(params))
          .photos.thumbnail.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
) {
  return ['admin', '/admin/directory/v1/users/{userKey}/tokens', toValue(params)] as const
}

export function getAdminDirectoryV1UsersUserKeyTokensQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1UsersUserKeyTokensQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .users(toValue(params))
        .tokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1UsersUserKeyTokensQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdminDirectoryV1UsersUserKeyTokensQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .users(toValue(params))
          .tokens.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdminDirectoryV1UsersUserKeyTokensClientIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']>[0]
  >,
) {
  return [
    'admin',
    '/admin/directory/v1/users/{userKey}/tokens/{clientId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdminDirectoryV1UsersUserKeyTokensClientIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1UsersUserKeyTokensClientIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .users(toValue(params))
        .tokens(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.admin.directory.v1.users>['tokens']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1UsersUserKeyTokensClientIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1UsersUserKeyTokensClientIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .users(toValue(params))
          .tokens(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']>[0]
  >,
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
        .users(toValue(params))
        .tokens(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.directory.v1.users>['tokens']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
) {
  return [
    'admin',
    '/admin/directory/v1/users/{userKey}/verificationCodes',
    toValue(params),
  ] as const
}

export function getAdminDirectoryV1UsersUserKeyVerificationCodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1UsersUserKeyVerificationCodesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory.v1
        .users(toValue(params))
        .verificationCodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1.users>['verificationCodes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1UsersUserKeyVerificationCodesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdminDirectoryV1UsersUserKeyVerificationCodesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory.v1
          .users(toValue(params))
          .verificationCodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
) {
  return ['admin', '/admin/directory/v1/{name}', toValue(params)] as const
}

export function getAdminDirectoryV1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.directory.v1>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory
        .v1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.directory.v1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1NameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdminDirectoryV1NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory
          .v1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>) {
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
      const { data, error } = await client.admin.directory.v1(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>) {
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
      const { data, error } = await client.admin.directory.v1(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/{parent}/chrome/printServers',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdminDirectoryV1ParentChromePrintServersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1ParentChromePrintServersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory
        .v1(toValue(params))
        .chrome.printServers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.admin.directory.v1>['chrome']['printServers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1ParentChromePrintServersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1ParentChromePrintServersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory
          .v1(toValue(params))
          .chrome.printServers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>) {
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
        .v1(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>) {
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
        .v1(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>) {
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
        .v1(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/{parent}/chrome/printers',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdminDirectoryV1ParentChromePrintersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAdminDirectoryV1ParentChromePrintersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory
        .v1(toValue(params))
        .chrome.printers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.directory.v1>['chrome']['printers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDirectoryV1ParentChromePrintersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1ParentChromePrintersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory
          .v1(toValue(params))
          .chrome.printers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>) {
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
        .v1(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>) {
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
        .v1(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>) {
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
        .v1(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1>['chrome']['printers:listPrinterModels']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/directory/v1/{parent}/chrome/printers:listPrinterModels',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdminDirectoryV1ParentChromePrintersListPrinterModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: Parameters<
    ReturnType<typeof client.admin.directory.v1>['chrome']['printers:listPrinterModels']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminDirectoryV1ParentChromePrintersListPrinterModelsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.directory
        .v1(toValue(params))
        .chrome['printers:listPrinterModels'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.directory.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAdminDirectoryV1ParentChromePrintersListPrinterModelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminDirectoryV1ParentChromePrintersListPrinterModelsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.directory
          .v1(toValue(params))
          .chrome['printers:listPrinterModels'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
