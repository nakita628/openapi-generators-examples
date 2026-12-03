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

export function getApiKey() {
  return ['api'] as const
}

export function getPutApiAccessTokenMutationKey() {
  return ['api', '/api/AccessToken', 'PUT'] as const
}

export function getPutApiAccessTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.AccessToken.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.AccessToken.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.AccessToken.put>[0]
      options?: Parameters<typeof client.api.AccessToken.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.AccessToken.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiAccessToken<
  TError = Exclude<Awaited<ReturnType<typeof client.api.AccessToken.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.AccessToken.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.AccessToken.put>[0]
            options?: Parameters<typeof client.api.AccessToken.put>[1]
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
  const mutationDefaults = getPutApiAccessTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAccountLoginQueryKey() {
  return ['api', '/api/Account/login'] as const
}

export function getApiAccountLoginQueryOptions(
  options?: Parameters<typeof client.api.Account.login.get>[0],
) {
  return {
    queryKey: getApiAccountLoginQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Account.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAccountLogin<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Account.login.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Account.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Account.login.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Account.login.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAccountLoginQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Account.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAccountLoginQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Account.login.get({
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

export function getPostApiAccountLoginMutationKey() {
  return ['api', '/api/Account/login', 'POST'] as const
}

export function getPostApiAccountLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Account.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Account.login.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.Account.login.post>[0]
      options?: Parameters<typeof client.api.Account.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAccountLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Account.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAccountLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Account.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Account.login.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.Account.login.post>[0]
            options?: Parameters<typeof client.api.Account.login.post>[1]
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
  const mutationDefaults = getPostApiAccountLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiActionsMutationKey() {
  return ['api', '/api/Actions', 'POST'] as const
}

export function getPostApiActionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Actions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Actions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.Actions.post>[0]
      options?: Parameters<typeof client.api.Actions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiActions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Actions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.Actions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.Actions.post>[0]
            options?: Parameters<typeof client.api.Actions.post>[1]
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
  const mutationDefaults = getPostApiActionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiActionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Actions>[0]>,
) {
  return ['api', '/api/Actions/{id}', toValue(params)] as const
}

export function getApiActionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Actions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Actions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiActionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Actions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiActionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Actions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Actions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Actions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Actions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiActionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Actions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiActionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Actions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiAdditionalDeviceInformationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.AdditionalDeviceInformation>[0]>,
) {
  return ['api', '/api/AdditionalDeviceInformation/{id}', toValue(params)] as const
}

export function getApiAdditionalDeviceInformationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.AdditionalDeviceInformation>[0]>,
  options?: Parameters<ReturnType<typeof client.api.AdditionalDeviceInformation>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAdditionalDeviceInformationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .AdditionalDeviceInformation(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiAdditionalDeviceInformationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.AdditionalDeviceInformation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.AdditionalDeviceInformation>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.AdditionalDeviceInformation>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.AdditionalDeviceInformation>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.AdditionalDeviceInformation>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAdditionalDeviceInformationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.AdditionalDeviceInformation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAdditionalDeviceInformationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .AdditionalDeviceInformation(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCustomDeviceQueryKey() {
  return ['api', '/api/CustomDevice'] as const
}

export function getApiCustomDeviceQueryOptions(
  options?: Parameters<typeof client.api.CustomDevice.get>[0],
) {
  return {
    queryKey: getApiCustomDeviceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.CustomDevice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCustomDevice<
  TData = Extract<Awaited<ReturnType<typeof client.api.CustomDevice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.CustomDevice.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.CustomDevice.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.CustomDevice.get>>, { error: null }>['data'],
          ReturnType<typeof getApiCustomDeviceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.CustomDevice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCustomDeviceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.CustomDevice.get({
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

export function getPostApiCustomDeviceMutationKey() {
  return ['api', '/api/CustomDevice', 'POST'] as const
}

export function getPostApiCustomDeviceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.CustomDevice.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.CustomDevice.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.CustomDevice.post>[0]
      options?: Parameters<typeof client.api.CustomDevice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCustomDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.CustomDevice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCustomDevice<
  TError = Exclude<Awaited<ReturnType<typeof client.api.CustomDevice.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.CustomDevice.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.CustomDevice.post>[0]
            options?: Parameters<typeof client.api.CustomDevice.post>[1]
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
  const mutationDefaults = getPostApiCustomDeviceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiCustomDeviceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.CustomDevice>[0]>,
) {
  return ['api', '/api/CustomDevice/{id}', toValue(params)] as const
}

export function getApiCustomDeviceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.CustomDevice>[0]>,
  options?: Parameters<ReturnType<typeof client.api.CustomDevice>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCustomDeviceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .CustomDevice(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCustomDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.CustomDevice>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.CustomDevice>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.CustomDevice>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.CustomDevice>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.CustomDevice>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCustomDeviceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.CustomDevice>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCustomDeviceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .CustomDevice(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDeviceBySerialQueryKey(
  options: Parameters<typeof client.api.DeviceBySerial.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/DeviceBySerial', keyArgs] as const
}

export function getApiDeviceBySerialQueryOptions(
  options: Parameters<typeof client.api.DeviceBySerial.get>[0],
) {
  return {
    queryKey: getApiDeviceBySerialQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.DeviceBySerial.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDeviceBySerial<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.DeviceBySerial.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.DeviceBySerial.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.DeviceBySerial.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.DeviceBySerial.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDeviceBySerialQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.DeviceBySerial.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDeviceBySerialQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.DeviceBySerial.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDevicesQueryKey() {
  return ['api', '/api/Devices'] as const
}

export function getApiDevicesQueryOptions(options?: Parameters<typeof client.api.Devices.get>[0]) {
  return {
    queryKey: getApiDevicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDevices<
  TData = Extract<Awaited<ReturnType<typeof client.api.Devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Devices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Devices.get>>, { error: null }>['data'],
          ReturnType<typeof getApiDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDevicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Devices.get({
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

export function getPostApiDevicesMutationKey() {
  return ['api', '/api/Devices', 'POST'] as const
}

export function getPostApiDevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Devices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.Devices.post>[0]
      options?: Parameters<typeof client.api.Devices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.Devices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.Devices.post>[0]
            options?: Parameters<typeof client.api.Devices.post>[1]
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
  const mutationDefaults = getPostApiDevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiDevicesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Devices>[0]>,
) {
  return ['api', '/api/Devices/{id}', toValue(params)] as const
}

export function getApiDevicesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Devices>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Devices>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDevicesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Devices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Devices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Devices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDevicesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDevicesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Devices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiDevicesIdMutationKey() {
  return ['api', '/api/Devices/{id}', 'PUT'] as const
}

export function getPutApiDevicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Devices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.Devices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Devices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.Devices>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.Devices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDevicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Devices(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Devices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Devices>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.Devices>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.Devices>['put']>[1]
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
  const mutationDefaults = getPutApiDevicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiDevicesByEnergyQueryKey(
  options: Parameters<typeof client.api.DevicesByEnergy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/DevicesByEnergy', keyArgs] as const
}

export function getApiDevicesByEnergyQueryOptions(
  options: Parameters<typeof client.api.DevicesByEnergy.get>[0],
) {
  return {
    queryKey: getApiDevicesByEnergyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.DevicesByEnergy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDevicesByEnergy<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.DevicesByEnergy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.DevicesByEnergy.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.DevicesByEnergy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.DevicesByEnergy.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDevicesByEnergyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.DevicesByEnergy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDevicesByEnergyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.DevicesByEnergy.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDevicesBySubTypeQueryKey(
  options: Parameters<typeof client.api.DevicesBySubType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/DevicesBySubType', keyArgs] as const
}

export function getApiDevicesBySubTypeQueryOptions(
  options: Parameters<typeof client.api.DevicesBySubType.get>[0],
) {
  return {
    queryKey: getApiDevicesBySubTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.DevicesBySubType.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDevicesBySubType<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.DevicesBySubType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.DevicesBySubType.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.DevicesBySubType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.DevicesBySubType.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDevicesBySubTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.DevicesBySubType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDevicesBySubTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.DevicesBySubType.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFastSendDeviceValuesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.FastSendDeviceValues>[0]>,
) {
  return ['api', '/api/FastSendDeviceValues/{id}', toValue(params)] as const
}

export function getApiFastSendDeviceValuesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.FastSendDeviceValues>[0]>,
  options?: Parameters<ReturnType<typeof client.api.FastSendDeviceValues>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiFastSendDeviceValuesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .FastSendDeviceValues(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiFastSendDeviceValuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.FastSendDeviceValues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.FastSendDeviceValues>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.FastSendDeviceValues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.FastSendDeviceValues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.FastSendDeviceValues>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFastSendDeviceValuesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.FastSendDeviceValues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiFastSendDeviceValuesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .FastSendDeviceValues(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFolderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Folder>[0]>,
) {
  return ['api', '/api/Folder/{id}', toValue(params)] as const
}

export function getApiFolderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Folder>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Folder>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiFolderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Folder(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Folder>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Folder>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Folder>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Folder>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Folder>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFolderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Folder>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiFolderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Folder(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFolderMenuQueryKey(
  options?: Parameters<typeof client.api.FolderMenu.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/FolderMenu', keyArgs] as const
}

export function getApiFolderMenuQueryOptions(
  options?: Parameters<typeof client.api.FolderMenu.get>[0],
) {
  return {
    queryKey: getApiFolderMenuQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.FolderMenu.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFolderMenu<
  TData = Extract<Awaited<ReturnType<typeof client.api.FolderMenu.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.FolderMenu.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.FolderMenu.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.FolderMenu.get>>, { error: null }>['data'],
          ReturnType<typeof getApiFolderMenuQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.FolderMenu.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFolderMenuQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.FolderMenu.get({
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

export function getPostApiFolderMenuMutationKey() {
  return ['api', '/api/FolderMenu', 'POST'] as const
}

export function getPostApiFolderMenuMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.FolderMenu.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.FolderMenu.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.FolderMenu.post>[0]
      options?: Parameters<typeof client.api.FolderMenu.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFolderMenuMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.FolderMenu.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFolderMenu<
  TError = Exclude<Awaited<ReturnType<typeof client.api.FolderMenu.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.FolderMenu.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.FolderMenu.post>[0]
            options?: Parameters<typeof client.api.FolderMenu.post>[1]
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
  const mutationDefaults = getPostApiFolderMenuMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiHealthQueryKey() {
  return ['api', '/api/Health'] as const
}

export function getApiHealthQueryOptions(options?: Parameters<typeof client.api.Health.get>[0]) {
  return {
    queryKey: getApiHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiHealth<
  TData = Extract<Awaited<ReturnType<typeof client.api.Health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Health.get>>, { error: null }>['data'],
          ReturnType<typeof getApiHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Health.get({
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

export function getPostApiMBusMutationKey() {
  return ['api', '/api/MBus', 'POST'] as const
}

export function getPostApiMBusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.MBus.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.MBus.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.MBus.post>[0]
      options?: Parameters<typeof client.api.MBus.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMBusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.MBus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMBus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.MBus.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.MBus.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.MBus.post>[0]
            options?: Parameters<typeof client.api.MBus.post>[1]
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
  const mutationDefaults = getPostApiMBusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiMeterFolderInformationMutationKey() {
  return ['api', '/api/MeterFolderInformation', 'POST'] as const
}

export function getPostApiMeterFolderInformationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.MeterFolderInformation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.MeterFolderInformation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.MeterFolderInformation.post>[0]
      options?: Parameters<typeof client.api.MeterFolderInformation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMeterFolderInformationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.MeterFolderInformation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMeterFolderInformation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.MeterFolderInformation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.MeterFolderInformation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.MeterFolderInformation.post>[0]
            options?: Parameters<typeof client.api.MeterFolderInformation.post>[1]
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
  const mutationDefaults = getPostApiMeterFolderInformationMutationOptions<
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

export function getApiMeterFolderInformationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.MeterFolderInformation>[0]>,
) {
  return ['api', '/api/MeterFolderInformation/{id}', toValue(params)] as const
}

export function getApiMeterFolderInformationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.MeterFolderInformation>[0]>,
  options?: Parameters<ReturnType<typeof client.api.MeterFolderInformation>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMeterFolderInformationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .MeterFolderInformation(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiMeterFolderInformationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.MeterFolderInformation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.MeterFolderInformation>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.MeterFolderInformation>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.MeterFolderInformation>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.MeterFolderInformation>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMeterFolderInformationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.MeterFolderInformation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMeterFolderInformationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .MeterFolderInformation(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMeterValuesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.MeterValues>[0]>,
  options: Parameters<ReturnType<typeof client.api.MeterValues>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/MeterValues/{id}', toValue(params), keyArgs] as const
}

export function getApiMeterValuesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.MeterValues>[0]>,
  options: Parameters<ReturnType<typeof client.api.MeterValues>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMeterValuesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .MeterValues(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiMeterValuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.MeterValues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.MeterValues>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.MeterValues>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.MeterValues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.MeterValues>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMeterValuesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.MeterValues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMeterValuesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .MeterValues(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiRegisterForRealtimeApiQueryKey() {
  return ['api', '/api/RegisterForRealtimeApi'] as const
}

export function getApiRegisterForRealtimeApiQueryOptions(
  options?: Parameters<typeof client.api.RegisterForRealtimeApi.get>[0],
) {
  return {
    queryKey: getApiRegisterForRealtimeApiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.RegisterForRealtimeApi.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiRegisterForRealtimeApi<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.RegisterForRealtimeApi.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.RegisterForRealtimeApi.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.RegisterForRealtimeApi.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.RegisterForRealtimeApi.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRegisterForRealtimeApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.RegisterForRealtimeApi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRegisterForRealtimeApiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.RegisterForRealtimeApi.get({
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

export function getPostApiRegisterForRealtimeApiMutationKey() {
  return ['api', '/api/RegisterForRealtimeApi', 'POST'] as const
}

export function getPostApiRegisterForRealtimeApiMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.RegisterForRealtimeApi.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.RegisterForRealtimeApi.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.RegisterForRealtimeApi.post>[0]
      options?: Parameters<typeof client.api.RegisterForRealtimeApi.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRegisterForRealtimeApiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.RegisterForRealtimeApi.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRegisterForRealtimeApi<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.RegisterForRealtimeApi.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.RegisterForRealtimeApi.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.RegisterForRealtimeApi.post>[0]
            options?: Parameters<typeof client.api.RegisterForRealtimeApi.post>[1]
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
  const mutationDefaults = getPostApiRegisterForRealtimeApiMutationOptions<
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

export function getDeleteApiRegisterForRealtimeApiIdMutationKey() {
  return ['api', '/api/RegisterForRealtimeApi/{id}', 'DELETE'] as const
}

export function getDeleteApiRegisterForRealtimeApiIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.RegisterForRealtimeApi>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.RegisterForRealtimeApi>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.RegisterForRealtimeApi>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.RegisterForRealtimeApi>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.RegisterForRealtimeApi>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRegisterForRealtimeApiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .RegisterForRealtimeApi(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiRegisterForRealtimeApiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.RegisterForRealtimeApi>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.RegisterForRealtimeApi>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.RegisterForRealtimeApi>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.RegisterForRealtimeApi>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.RegisterForRealtimeApi>['delete']>[1]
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
  const mutationDefaults = getDeleteApiRegisterForRealtimeApiIdMutationOptions<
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

export function getPostApiSmartMeDeviceConfigurationMutationKey() {
  return ['api', '/api/SmartMeDeviceConfiguration', 'POST'] as const
}

export function getPostApiSmartMeDeviceConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.SmartMeDeviceConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.SmartMeDeviceConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.SmartMeDeviceConfiguration.post>[0]
      options?: Parameters<typeof client.api.SmartMeDeviceConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSmartMeDeviceConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.SmartMeDeviceConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSmartMeDeviceConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.SmartMeDeviceConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.SmartMeDeviceConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.SmartMeDeviceConfiguration.post>[0]
            options?: Parameters<typeof client.api.SmartMeDeviceConfiguration.post>[1]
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
  const mutationDefaults = getPostApiSmartMeDeviceConfigurationMutationOptions<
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

export function getApiSmartMeDeviceConfigurationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.SmartMeDeviceConfiguration>[0]>,
) {
  return ['api', '/api/SmartMeDeviceConfiguration/{id}', toValue(params)] as const
}

export function getApiSmartMeDeviceConfigurationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.SmartMeDeviceConfiguration>[0]>,
  options?: Parameters<ReturnType<typeof client.api.SmartMeDeviceConfiguration>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSmartMeDeviceConfigurationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .SmartMeDeviceConfiguration(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiSmartMeDeviceConfigurationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.SmartMeDeviceConfiguration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.SmartMeDeviceConfiguration>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.SmartMeDeviceConfiguration>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.SmartMeDeviceConfiguration>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.SmartMeDeviceConfiguration>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSmartMeDeviceConfigurationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.SmartMeDeviceConfiguration>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSmartMeDeviceConfigurationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .SmartMeDeviceConfiguration(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiSubUserMutationKey() {
  return ['api', '/api/SubUser', 'POST'] as const
}

export function getPostApiSubUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.SubUser.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.SubUser.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.SubUser.post>[0]
      options?: Parameters<typeof client.api.SubUser.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSubUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.SubUser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSubUser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.SubUser.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.SubUser.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.SubUser.post>[0]
            options?: Parameters<typeof client.api.SubUser.post>[1]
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
  const mutationDefaults = getPostApiSubUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSubUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.SubUser>[0]>,
) {
  return ['api', '/api/SubUser/{id}', toValue(params)] as const
}

export function getApiSubUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.SubUser>[0]>,
  options?: Parameters<ReturnType<typeof client.api.SubUser>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSubUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .SubUser(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiSubUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.SubUser>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.SubUser>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.SubUser>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.SubUser>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.SubUser>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.SubUser>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSubUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .SubUser(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiSubUserIdMutationKey() {
  return ['api', '/api/SubUser/{id}', 'DELETE'] as const
}

export function getDeleteApiSubUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.SubUser>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.SubUser>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.SubUser>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.SubUser>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.SubUser>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSubUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.SubUser(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSubUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.SubUser>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.SubUser>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.SubUser>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.SubUser>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.SubUser>['delete']>[1]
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
  const mutationDefaults = getDeleteApiSubUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserQueryKey() {
  return ['api', '/api/User'] as const
}

export function getApiUserQueryOptions(options?: Parameters<typeof client.api.User.get>[0]) {
  return {
    queryKey: getApiUserQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.User.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUser<
  TData = Extract<Awaited<ReturnType<typeof client.api.User.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.User.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.User.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.User.get>>, { error: null }>['data'],
          ReturnType<typeof getApiUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.User.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUserQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.User.get({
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

export function getDeleteApiUserMutationKey() {
  return ['api', '/api/User', 'DELETE'] as const
}

export function getDeleteApiUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.User.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.User.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.User.delete>[0]
      options?: Parameters<typeof client.api.User.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.User.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.User.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.User.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.User.delete>[0]
            options?: Parameters<typeof client.api.User.delete>[1]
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
  const mutationDefaults = getDeleteApiUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiValuesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Values>[0]>,
) {
  return ['api', '/api/Values/{id}', toValue(params)] as const
}

export function getApiValuesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Values>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Values>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiValuesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Values(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiValuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Values>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Values>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Values>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Values>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Values>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiValuesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Values>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiValuesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Values(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiValuesInPastIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ValuesInPast>[0]>,
  options: Parameters<ReturnType<typeof client.api.ValuesInPast>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ValuesInPast/{id}', toValue(params), keyArgs] as const
}

export function getApiValuesInPastIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ValuesInPast>[0]>,
  options: Parameters<ReturnType<typeof client.api.ValuesInPast>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiValuesInPastIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .ValuesInPast(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiValuesInPastId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPast>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPast>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ValuesInPast>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPast>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPast>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiValuesInPastIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.ValuesInPast>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiValuesInPastIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .ValuesInPast(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiValuesInPastMultipleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ValuesInPastMultiple>[0]>,
  options: Parameters<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ValuesInPastMultiple/{id}', toValue(params), keyArgs] as const
}

export function getApiValuesInPastMultipleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ValuesInPastMultiple>[0]>,
  options: Parameters<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiValuesInPastMultipleIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .ValuesInPastMultiple(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiValuesInPastMultipleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ValuesInPastMultiple>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiValuesInPastMultipleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiValuesInPastMultipleIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .ValuesInPastMultiple(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiVirtualBillingMeterActiveQueryKey() {
  return ['api', '/api/VirtualBillingMeterActive'] as const
}

export function getApiVirtualBillingMeterActiveQueryOptions(
  options?: Parameters<typeof client.api.VirtualBillingMeterActive.get>[0],
) {
  return {
    queryKey: getApiVirtualBillingMeterActiveQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.VirtualBillingMeterActive.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiVirtualBillingMeterActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.VirtualBillingMeterActive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.VirtualBillingMeterActive.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.VirtualBillingMeterActive.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.VirtualBillingMeterActive.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiVirtualBillingMeterActiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.VirtualBillingMeterActive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiVirtualBillingMeterActiveQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.VirtualBillingMeterActive.get({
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

export function getPostApiVirtualBillingMeterActiveMutationKey() {
  return ['api', '/api/VirtualBillingMeterActive', 'POST'] as const
}

export function getPostApiVirtualBillingMeterActiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.VirtualBillingMeterActive.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.VirtualBillingMeterActive.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.VirtualBillingMeterActive.post>[0]
      options?: Parameters<typeof client.api.VirtualBillingMeterActive.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiVirtualBillingMeterActiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.VirtualBillingMeterActive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiVirtualBillingMeterActive<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.VirtualBillingMeterActive.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.VirtualBillingMeterActive.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.VirtualBillingMeterActive.post>[0]
            options?: Parameters<typeof client.api.VirtualBillingMeterActive.post>[1]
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
  const mutationDefaults = getPostApiVirtualBillingMeterActiveMutationOptions<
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

export function getPostApiVirtualBillingMeterDeactivateMutationKey() {
  return ['api', '/api/VirtualBillingMeterDeactivate', 'POST'] as const
}

export function getPostApiVirtualBillingMeterDeactivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.VirtualBillingMeterDeactivate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.VirtualBillingMeterDeactivate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.VirtualBillingMeterDeactivate.post>[0]
      options?: Parameters<typeof client.api.VirtualBillingMeterDeactivate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiVirtualBillingMeterDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.VirtualBillingMeterDeactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiVirtualBillingMeterDeactivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.VirtualBillingMeterDeactivate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.VirtualBillingMeterDeactivate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.VirtualBillingMeterDeactivate.post>[0]
            options?: Parameters<typeof client.api.VirtualBillingMeterDeactivate.post>[1]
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
  const mutationDefaults = getPostApiVirtualBillingMeterDeactivateMutationOptions<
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

export function getApiVirtualBillingMetersQueryKey() {
  return ['api', '/api/VirtualBillingMeters'] as const
}

export function getApiVirtualBillingMetersQueryOptions(
  options?: Parameters<typeof client.api.VirtualBillingMeters.get>[0],
) {
  return {
    queryKey: getApiVirtualBillingMetersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.VirtualBillingMeters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiVirtualBillingMeters<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.VirtualBillingMeters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.VirtualBillingMeters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.VirtualBillingMeters.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.VirtualBillingMeters.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiVirtualBillingMetersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.VirtualBillingMeters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiVirtualBillingMetersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.VirtualBillingMeters.get({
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

export function getApiVirtualMeterCalculateFormulaQueryKey(
  options: Parameters<typeof client.api.VirtualMeterCalculateFormula.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/VirtualMeterCalculateFormula', keyArgs] as const
}

export function getApiVirtualMeterCalculateFormulaQueryOptions(
  options: Parameters<typeof client.api.VirtualMeterCalculateFormula.get>[0],
) {
  return {
    queryKey: getApiVirtualMeterCalculateFormulaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.VirtualMeterCalculateFormula.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiVirtualMeterCalculateFormula<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.VirtualMeterCalculateFormula.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.VirtualMeterCalculateFormula.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.VirtualMeterCalculateFormula.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.VirtualMeterCalculateFormula.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiVirtualMeterCalculateFormulaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.VirtualMeterCalculateFormula.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiVirtualMeterCalculateFormulaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.VirtualMeterCalculateFormula.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiVirtualTariffQueryKey() {
  return ['api', '/api/VirtualTariff'] as const
}

export function getApiVirtualTariffQueryOptions(
  options?: Parameters<typeof client.api.VirtualTariff.get>[0],
) {
  return {
    queryKey: getApiVirtualTariffQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.VirtualTariff.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiVirtualTariff<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.VirtualTariff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.VirtualTariff.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.VirtualTariff.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.VirtualTariff.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiVirtualTariffQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.VirtualTariff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiVirtualTariffQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.VirtualTariff.get({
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

export function getApiVirtualTariffIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.VirtualTariff>[0]>,
) {
  return ['api', '/api/VirtualTariff/{id}', toValue(params)] as const
}

export function getApiVirtualTariffIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.VirtualTariff>[0]>,
  options?: Parameters<ReturnType<typeof client.api.VirtualTariff>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiVirtualTariffIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .VirtualTariff(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiVirtualTariffId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariff>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariff>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.VirtualTariff>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariff>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariff>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiVirtualTariffIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.VirtualTariff>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiVirtualTariffIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .VirtualTariff(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiVirtualTariffConsumptionQueryKey(
  options: Parameters<typeof client.api.VirtualTariffConsumption.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/VirtualTariffConsumption', keyArgs] as const
}

export function getApiVirtualTariffConsumptionQueryOptions(
  options: Parameters<typeof client.api.VirtualTariffConsumption.get>[0],
) {
  return {
    queryKey: getApiVirtualTariffConsumptionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.VirtualTariffConsumption.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiVirtualTariffConsumption<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.VirtualTariffConsumption.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.VirtualTariffConsumption.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.VirtualTariffConsumption.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.VirtualTariffConsumption.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiVirtualTariffConsumptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.VirtualTariffConsumption.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiVirtualTariffConsumptionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.VirtualTariffConsumption.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiVirtualTariffsForPropertyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.VirtualTariffsForProperty>[0]>,
) {
  return ['api', '/api/VirtualTariffsForProperty/{id}', toValue(params)] as const
}

export function getApiVirtualTariffsForPropertyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.VirtualTariffsForProperty>[0]>,
  options?: Parameters<ReturnType<typeof client.api.VirtualTariffsForProperty>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiVirtualTariffsForPropertyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .VirtualTariffsForProperty(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiVirtualTariffsForPropertyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariffsForProperty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariffsForProperty>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.VirtualTariffsForProperty>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariffsForProperty>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariffsForProperty>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiVirtualTariffsForPropertyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.VirtualTariffsForProperty>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiVirtualTariffsForPropertyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .VirtualTariffsForProperty(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiVirtualTariffsStatusForPropertyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.VirtualTariffsStatusForProperty>[0]>,
) {
  return ['api', '/api/VirtualTariffsStatusForProperty/{id}', toValue(params)] as const
}

export function getApiVirtualTariffsStatusForPropertyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.VirtualTariffsStatusForProperty>[0]>,
  options?: Parameters<ReturnType<typeof client.api.VirtualTariffsStatusForProperty>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiVirtualTariffsStatusForPropertyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .VirtualTariffsStatusForProperty(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiVirtualTariffsStatusForPropertyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariffsStatusForProperty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.VirtualTariffsStatusForProperty>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.VirtualTariffsStatusForProperty>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.VirtualTariffsStatusForProperty>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.VirtualTariffsStatusForProperty>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiVirtualTariffsStatusForPropertyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.VirtualTariffsStatusForProperty>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiVirtualTariffsStatusForPropertyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .VirtualTariffsStatusForProperty(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiFolderAssignMutationKey() {
  return ['api', '/api/folder/assign', 'POST'] as const
}

export function getPostApiFolderAssignMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.folder.assign.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.folder.assign.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.folder.assign.post>[0]
      options: Parameters<typeof client.api.folder.assign.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFolderAssignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder.assign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFolderAssign<
  TError = Exclude<Awaited<ReturnType<typeof client.api.folder.assign.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.folder.assign.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.folder.assign.post>[0]
            options: Parameters<typeof client.api.folder.assign.post>[1]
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
  const mutationDefaults = getPostApiFolderAssignMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFolderSettingsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.folder.settings>[0]>,
) {
  return ['api', '/api/folder/settings/{id}', toValue(params)] as const
}

export function getApiFolderSettingsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.folder.settings>[0]>,
  options?: Parameters<ReturnType<typeof client.api.folder.settings>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiFolderSettingsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.folder
        .settings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiFolderSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.folder.settings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFolderSettingsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.folder.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiFolderSettingsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.folder
          .settings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiFolderSettingsIdMutationKey() {
  return ['api', '/api/folder/settings/{id}', 'POST'] as const
}

export function getPostApiFolderSettingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.folder.settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.folder.settings>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.folder.settings>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFolderSettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder.settings(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFolderSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.folder.settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.folder.settings>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.folder.settings>['post']>[1]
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
  const mutationDefaults = getPostApiFolderSettingsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiFolderSettingsIdMutationKey() {
  return ['api', '/api/folder/settings/{id}', 'DELETE'] as const
}

export function getDeleteApiFolderSettingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.folder.settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.folder.settings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.folder.settings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiFolderSettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder
        .settings(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiFolderSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.folder.settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.folder.settings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.folder.settings>['delete']>[1]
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
  const mutationDefaults = getDeleteApiFolderSettingsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiFolderUserAssignMutationKey() {
  return ['api', '/api/folder/user/assign', 'POST'] as const
}

export function getPostApiFolderUserAssignMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.folder.user.assign.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.folder.user.assign.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.folder.user.assign.post>[0]
      options: Parameters<typeof client.api.folder.user.assign.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFolderUserAssignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder.user.assign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFolderUserAssign<
  TError = Exclude<Awaited<ReturnType<typeof client.api.folder.user.assign.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.folder.user.assign.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.folder.user.assign.post>[0]
            options: Parameters<typeof client.api.folder.user.assign.post>[1]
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
  const mutationDefaults = getPostApiFolderUserAssignMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiFolderUserAssignMutationKey() {
  return ['api', '/api/folder/user/assign', 'DELETE'] as const
}

export function getDeleteApiFolderUserAssignMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.folder.user.assign.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.folder.user.assign.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.folder.user.assign.delete>[0]
      options: Parameters<typeof client.api.folder.user.assign.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiFolderUserAssignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder.user.assign.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiFolderUserAssign<
  TError = Exclude<Awaited<ReturnType<typeof client.api.folder.user.assign.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.folder.user.assign.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.folder.user.assign.delete>[0]
            options: Parameters<typeof client.api.folder.user.assign.delete>[1]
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
  const mutationDefaults = getDeleteApiFolderUserAssignMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOauthAuthorizeQueryKey(
  options: Parameters<typeof client.api.oauth.authorize.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/oauth/authorize', keyArgs] as const
}

export function getApiOauthAuthorizeQueryOptions(
  options: Parameters<typeof client.api.oauth.authorize.get>[0],
) {
  return {
    queryKey: getApiOauthAuthorizeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.oauth.authorize.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOauthAuthorize<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.oauth.authorize.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.oauth.authorize.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.oauth.authorize.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.oauth.authorize.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOauthAuthorizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.oauth.authorize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOauthAuthorizeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.oauth.authorize.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiOauthAuthorizeMutationKey() {
  return ['api', '/api/oauth/authorize', 'POST'] as const
}

export function getPostApiOauthAuthorizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.oauth.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.oauth.authorize.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.oauth.authorize.post>[0]
      options: Parameters<typeof client.api.oauth.authorize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOauthAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.oauth.authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.api.oauth.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.oauth.authorize.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.oauth.authorize.post>[0]
            options: Parameters<typeof client.api.oauth.authorize.post>[1]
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
  const mutationDefaults = getPostApiOauthAuthorizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPicoQueryKey() {
  return ['api', '/api/pico'] as const
}

export function getApiPicoQueryOptions(options?: Parameters<typeof client.api.pico.get>[0]) {
  return {
    queryKey: getApiPicoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pico.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPico<
  TData = Extract<Awaited<ReturnType<typeof client.api.pico.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pico.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.pico.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.pico.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPicoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.pico.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPicoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pico.get({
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

export function getApiPicoChargingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pico.charging>[0]>,
) {
  return ['api', '/api/pico/charging/{id}', toValue(params)] as const
}

export function getApiPicoChargingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pico.charging>[0]>,
  options?: Parameters<ReturnType<typeof client.api.pico.charging>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPicoChargingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pico
        .charging(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPicoChargingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.charging>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.charging>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pico.charging>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pico.charging>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pico.charging>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPicoChargingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pico.charging>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPicoChargingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pico
          .charging(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPicoHistoryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pico.history>[0]>,
) {
  return ['api', '/api/pico/history/{id}', toValue(params)] as const
}

export function getApiPicoHistoryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pico.history>[0]>,
  options?: Parameters<ReturnType<typeof client.api.pico.history>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPicoHistoryIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pico
        .history(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPicoHistoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.history>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.history>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pico.history>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pico.history>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pico.history>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPicoHistoryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pico.history>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPicoHistoryIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pico
          .history(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPicoLoadmanagementgroupQueryKey() {
  return ['api', '/api/pico/loadmanagementgroup'] as const
}

export function getApiPicoLoadmanagementgroupQueryOptions(
  options?: Parameters<typeof client.api.pico.loadmanagementgroup.get>[0],
) {
  return {
    queryKey: getApiPicoLoadmanagementgroupQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pico.loadmanagementgroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPicoLoadmanagementgroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.pico.loadmanagementgroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.pico.loadmanagementgroup.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.pico.loadmanagementgroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.pico.loadmanagementgroup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPicoLoadmanagementgroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.pico.loadmanagementgroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPicoLoadmanagementgroupQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pico.loadmanagementgroup.get({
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

export function getPostApiPicoLoadmanagementgroupCurrentSerialMutationKey() {
  return ['api', '/api/pico/loadmanagementgroup/current/{serial}', 'POST'] as const
}

export function getPostApiPicoLoadmanagementgroupCurrentSerialMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pico.loadmanagementgroup.current>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.pico.loadmanagementgroup.current>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pico.loadmanagementgroup.current>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.pico.loadmanagementgroup.current>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.pico.loadmanagementgroup.current>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPicoLoadmanagementgroupCurrentSerialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pico.loadmanagementgroup
        .current(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPicoLoadmanagementgroupCurrentSerial<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pico.loadmanagementgroup.current>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pico.loadmanagementgroup.current>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.pico.loadmanagementgroup.current>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.pico.loadmanagementgroup.current>['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.pico.loadmanagementgroup.current>['post']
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
  const mutationDefaults = getPostApiPicoLoadmanagementgroupCurrentSerialMutationOptions<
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

export function getApiPicoLoadmanagementgroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pico.loadmanagementgroup>[0]>,
) {
  return ['api', '/api/pico/loadmanagementgroup/{id}', toValue(params)] as const
}

export function getApiPicoLoadmanagementgroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pico.loadmanagementgroup>[0]>,
  options?: Parameters<ReturnType<typeof client.api.pico.loadmanagementgroup>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPicoLoadmanagementgroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pico
        .loadmanagementgroup(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPicoLoadmanagementgroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.loadmanagementgroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.loadmanagementgroup>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pico.loadmanagementgroup>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pico.loadmanagementgroup>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pico.loadmanagementgroup>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPicoLoadmanagementgroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pico.loadmanagementgroup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPicoLoadmanagementgroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pico
          .loadmanagementgroup(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPicoSettingsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pico.settings>[0]>,
) {
  return ['api', '/api/pico/settings/{id}', toValue(params)] as const
}

export function getApiPicoSettingsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pico.settings>[0]>,
  options?: Parameters<ReturnType<typeof client.api.pico.settings>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPicoSettingsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pico
        .settings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPicoSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.settings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pico.settings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pico.settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pico.settings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPicoSettingsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pico.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPicoSettingsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pico
          .settings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiPicoTryenablecablelockIdMutationKey() {
  return ['api', '/api/pico/tryenablecablelock/{id}', 'POST'] as const
}

export function getPostApiPicoTryenablecablelockIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.tryenablecablelock>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.pico.tryenablecablelock>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pico.tryenablecablelock>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.pico.tryenablecablelock>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.pico.tryenablecablelock>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPicoTryenablecablelockIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pico
        .tryenablecablelock(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPicoTryenablecablelockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.tryenablecablelock>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pico.tryenablecablelock>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pico.tryenablecablelock>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.pico.tryenablecablelock>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.pico.tryenablecablelock>['post']>[1]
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
  const mutationDefaults = getPostApiPicoTryenablecablelockIdMutationOptions<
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
