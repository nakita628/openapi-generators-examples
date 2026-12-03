import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPutApiAccessToken<
  TError = Exclude<Awaited<ReturnType<typeof client.api.AccessToken.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.AccessToken.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.AccessToken.put>[0]
          options?: Parameters<typeof client.api.AccessToken.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiAccessTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAccountLoginQueryKey() {
  return ['api', '/api/Account/login'] as const
}

export function getApiAccountLoginQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Account.login.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Account.login.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Account.login.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Account.login.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAccountLoginQueryKey>
  >({
    queryKey: getApiAccountLoginQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Account.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiAccountLogin<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Account.login.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Account.login.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Account.login.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAccountLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Account.login.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAccountLoginQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiAccountLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Account.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.Account.login.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.Account.login.post>[0]
          options?: Parameters<typeof client.api.Account.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiAccountLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiActions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Actions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.Actions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.Actions.post>[0]
          options?: Parameters<typeof client.api.Actions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiActionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiActionsIdQueryKey(params: Parameters<typeof client.api.Actions>[0]) {
  return ['api', '/api/Actions/{id}', params] as const
}

export function getApiActionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Actions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Actions>[0],
  options?: Parameters<ReturnType<typeof client.api.Actions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Actions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiActionsIdQueryKey>
  >({
    queryKey: getApiActionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Actions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiActionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Actions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Actions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Actions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiActionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Actions>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiActionsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiAdditionalDeviceInformationIdQueryKey(
  params: Parameters<typeof client.api.AdditionalDeviceInformation>[0],
) {
  return ['api', '/api/AdditionalDeviceInformation/{id}', params] as const
}

export function getApiAdditionalDeviceInformationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.AdditionalDeviceInformation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.AdditionalDeviceInformation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.AdditionalDeviceInformation>[0],
  options?: Parameters<ReturnType<typeof client.api.AdditionalDeviceInformation>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.AdditionalDeviceInformation>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdditionalDeviceInformationIdQueryKey>
  >({
    queryKey: getApiAdditionalDeviceInformationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .AdditionalDeviceInformation(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiAdditionalDeviceInformationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.AdditionalDeviceInformation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.AdditionalDeviceInformation>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.AdditionalDeviceInformation>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.AdditionalDeviceInformation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdditionalDeviceInformationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.AdditionalDeviceInformation>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdditionalDeviceInformationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiCustomDeviceQueryKey() {
  return ['api', '/api/CustomDevice'] as const
}

export function getApiCustomDeviceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.CustomDevice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.CustomDevice.get>>['error'], null>,
>(options?: Parameters<typeof client.api.CustomDevice.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.CustomDevice.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCustomDeviceQueryKey>
  >({
    queryKey: getApiCustomDeviceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.CustomDevice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCustomDevice<
  TData = Extract<Awaited<ReturnType<typeof client.api.CustomDevice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.CustomDevice.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.CustomDevice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomDeviceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.CustomDevice.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCustomDeviceQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiCustomDevice<
  TError = Exclude<Awaited<ReturnType<typeof client.api.CustomDevice.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.CustomDevice.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.CustomDevice.post>[0]
          options?: Parameters<typeof client.api.CustomDevice.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCustomDeviceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCustomDeviceIdQueryKey(
  params: Parameters<typeof client.api.CustomDevice>[0],
) {
  return ['api', '/api/CustomDevice/{id}', params] as const
}

export function getApiCustomDeviceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.CustomDevice>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.CustomDevice>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.CustomDevice>[0],
  options?: Parameters<ReturnType<typeof client.api.CustomDevice>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.CustomDevice>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCustomDeviceIdQueryKey>
  >({
    queryKey: getApiCustomDeviceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .CustomDevice(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCustomDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.CustomDevice>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.CustomDevice>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.CustomDevice>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.CustomDevice>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomDeviceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.CustomDevice>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCustomDeviceIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiDeviceBySerialQueryKey(
  options: Parameters<typeof client.api.DeviceBySerial.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/DeviceBySerial', keyArgs] as const
}

export function getApiDeviceBySerialQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.DeviceBySerial.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.DeviceBySerial.get>>['error'], null>,
>(options: Parameters<typeof client.api.DeviceBySerial.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.DeviceBySerial.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDeviceBySerialQueryKey>
  >({
    queryKey: getApiDeviceBySerialQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.DeviceBySerial.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiDeviceBySerial<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.DeviceBySerial.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.DeviceBySerial.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.DeviceBySerial.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDeviceBySerialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.DeviceBySerial.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiDeviceBySerialQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiDevicesQueryKey() {
  return ['api', '/api/Devices'] as const
}

export function getApiDevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Devices.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDevicesQueryKey>
  >({
    queryKey: getApiDevicesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiDevices<
  TData = Extract<Awaited<ReturnType<typeof client.api.Devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Devices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Devices.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.Devices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.Devices.post>[0]
          options?: Parameters<typeof client.api.Devices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiDevicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiDevicesIdQueryKey(params: Parameters<typeof client.api.Devices>[0]) {
  return ['api', '/api/Devices/{id}', params] as const
}

export function getApiDevicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Devices>[0],
  options?: Parameters<ReturnType<typeof client.api.Devices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Devices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDevicesIdQueryKey>
  >({
    queryKey: getApiDevicesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiDevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Devices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Devices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDevicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Devices>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiDevicesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.Devices>[0]) {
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
      const { data, error } = await client.api.Devices(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Devices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.Devices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiDevicesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiDevicesByEnergyQueryKey(
  options: Parameters<typeof client.api.DevicesByEnergy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/DevicesByEnergy', keyArgs] as const
}

export function getApiDevicesByEnergyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.DevicesByEnergy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.DevicesByEnergy.get>>['error'], null>,
>(options: Parameters<typeof client.api.DevicesByEnergy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.DevicesByEnergy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDevicesByEnergyQueryKey>
  >({
    queryKey: getApiDevicesByEnergyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.DevicesByEnergy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiDevicesByEnergy<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.DevicesByEnergy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.DevicesByEnergy.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.DevicesByEnergy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDevicesByEnergyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.DevicesByEnergy.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiDevicesByEnergyQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiDevicesBySubTypeQueryKey(
  options: Parameters<typeof client.api.DevicesBySubType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/DevicesBySubType', keyArgs] as const
}

export function getApiDevicesBySubTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.DevicesBySubType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.DevicesBySubType.get>>['error'], null>,
>(options: Parameters<typeof client.api.DevicesBySubType.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.DevicesBySubType.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDevicesBySubTypeQueryKey>
  >({
    queryKey: getApiDevicesBySubTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.DevicesBySubType.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiDevicesBySubType<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.DevicesBySubType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.DevicesBySubType.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.DevicesBySubType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDevicesBySubTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.DevicesBySubType.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiDevicesBySubTypeQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiFastSendDeviceValuesIdQueryKey(
  params: Parameters<typeof client.api.FastSendDeviceValues>[0],
) {
  return ['api', '/api/FastSendDeviceValues/{id}', params] as const
}

export function getApiFastSendDeviceValuesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.FastSendDeviceValues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.FastSendDeviceValues>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.FastSendDeviceValues>[0],
  options?: Parameters<ReturnType<typeof client.api.FastSendDeviceValues>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.FastSendDeviceValues>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFastSendDeviceValuesIdQueryKey>
  >({
    queryKey: getApiFastSendDeviceValuesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .FastSendDeviceValues(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiFastSendDeviceValuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.FastSendDeviceValues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.FastSendDeviceValues>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.FastSendDeviceValues>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.FastSendDeviceValues>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFastSendDeviceValuesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.FastSendDeviceValues>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiFastSendDeviceValuesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiFolderIdQueryKey(params: Parameters<typeof client.api.Folder>[0]) {
  return ['api', '/api/Folder/{id}', params] as const
}

export function getApiFolderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Folder>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Folder>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.Folder>[0],
  options?: Parameters<ReturnType<typeof client.api.Folder>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Folder>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFolderIdQueryKey>
  >({
    queryKey: getApiFolderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Folder(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Folder>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Folder>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.Folder>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Folder>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Folder>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFolderIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiFolderMenuQueryKey(
  options?: Parameters<typeof client.api.FolderMenu.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/FolderMenu', keyArgs] as const
}

export function getApiFolderMenuQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.FolderMenu.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.FolderMenu.get>>['error'], null>,
>(options?: Parameters<typeof client.api.FolderMenu.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.FolderMenu.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFolderMenuQueryKey>
  >({
    queryKey: getApiFolderMenuQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.FolderMenu.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiFolderMenu<
  TData = Extract<Awaited<ReturnType<typeof client.api.FolderMenu.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.FolderMenu.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.FolderMenu.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderMenuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.FolderMenu.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFolderMenuQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiFolderMenu<
  TError = Exclude<Awaited<ReturnType<typeof client.api.FolderMenu.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.FolderMenu.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.FolderMenu.post>[0]
          options?: Parameters<typeof client.api.FolderMenu.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiFolderMenuMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiHealthQueryKey() {
  return ['api', '/api/Health'] as const
}

export function getApiHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Health.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiHealthQueryKey>
  >({
    queryKey: getApiHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiHealth<
  TData = Extract<Awaited<ReturnType<typeof client.api.Health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Health.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHealthQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiMBus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.MBus.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.MBus.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.MBus.post>[0]
          options?: Parameters<typeof client.api.MBus.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiMBusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiMeterFolderInformation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.MeterFolderInformation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiMeterFolderInformationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiMeterFolderInformationIdQueryKey(
  params: Parameters<typeof client.api.MeterFolderInformation>[0],
) {
  return ['api', '/api/MeterFolderInformation/{id}', params] as const
}

export function getApiMeterFolderInformationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.MeterFolderInformation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.MeterFolderInformation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.MeterFolderInformation>[0],
  options?: Parameters<ReturnType<typeof client.api.MeterFolderInformation>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.MeterFolderInformation>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMeterFolderInformationIdQueryKey>
  >({
    queryKey: getApiMeterFolderInformationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .MeterFolderInformation(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiMeterFolderInformationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.MeterFolderInformation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.MeterFolderInformation>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.MeterFolderInformation>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.MeterFolderInformation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMeterFolderInformationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.MeterFolderInformation>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMeterFolderInformationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiMeterValuesIdQueryKey(
  params: Parameters<typeof client.api.MeterValues>[0],
  options: Parameters<ReturnType<typeof client.api.MeterValues>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/MeterValues/{id}', params, keyArgs] as const
}

export function getApiMeterValuesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.MeterValues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.MeterValues>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.MeterValues>[0],
  options: Parameters<ReturnType<typeof client.api.MeterValues>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.MeterValues>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMeterValuesIdQueryKey>
  >({
    queryKey: getApiMeterValuesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .MeterValues(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiMeterValuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.MeterValues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.MeterValues>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.MeterValues>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.MeterValues>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMeterValuesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.MeterValues>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiMeterValuesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiRegisterForRealtimeApiQueryKey() {
  return ['api', '/api/RegisterForRealtimeApi'] as const
}

export function getApiRegisterForRealtimeApiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.RegisterForRealtimeApi.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.RegisterForRealtimeApi.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.RegisterForRealtimeApi.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.RegisterForRealtimeApi.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRegisterForRealtimeApiQueryKey>
  >({
    queryKey: getApiRegisterForRealtimeApiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.RegisterForRealtimeApi.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiRegisterForRealtimeApi<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.RegisterForRealtimeApi.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.RegisterForRealtimeApi.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.RegisterForRealtimeApi.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRegisterForRealtimeApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.RegisterForRealtimeApi.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRegisterForRealtimeApiQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiRegisterForRealtimeApi<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.RegisterForRealtimeApi.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRegisterForRealtimeApiMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.RegisterForRealtimeApi>[0]) {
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
      const { data, error } = await client.api.RegisterForRealtimeApi(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiRegisterForRealtimeApiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.RegisterForRealtimeApi>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.RegisterForRealtimeApi>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiRegisterForRealtimeApiIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiSmartMeDeviceConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.SmartMeDeviceConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSmartMeDeviceConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSmartMeDeviceConfigurationIdQueryKey(
  params: Parameters<typeof client.api.SmartMeDeviceConfiguration>[0],
) {
  return ['api', '/api/SmartMeDeviceConfiguration/{id}', params] as const
}

export function getApiSmartMeDeviceConfigurationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.SmartMeDeviceConfiguration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.SmartMeDeviceConfiguration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.SmartMeDeviceConfiguration>[0],
  options?: Parameters<ReturnType<typeof client.api.SmartMeDeviceConfiguration>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.SmartMeDeviceConfiguration>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSmartMeDeviceConfigurationIdQueryKey>
  >({
    queryKey: getApiSmartMeDeviceConfigurationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .SmartMeDeviceConfiguration(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSmartMeDeviceConfigurationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.SmartMeDeviceConfiguration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.SmartMeDeviceConfiguration>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.SmartMeDeviceConfiguration>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.SmartMeDeviceConfiguration>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSmartMeDeviceConfigurationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.SmartMeDeviceConfiguration>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSmartMeDeviceConfigurationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostApiSubUser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.SubUser.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.SubUser.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.SubUser.post>[0]
          options?: Parameters<typeof client.api.SubUser.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSubUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSubUserIdQueryKey(params: Parameters<typeof client.api.SubUser>[0]) {
  return ['api', '/api/SubUser/{id}', params] as const
}

export function getApiSubUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.SubUser>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.SubUser>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.SubUser>[0],
  options?: Parameters<ReturnType<typeof client.api.SubUser>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.SubUser>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubUserIdQueryKey>
  >({
    queryKey: getApiSubUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .SubUser(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSubUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.SubUser>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.SubUser>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.SubUser>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.SubUser>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.SubUser>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSubUserIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.SubUser>[0]) {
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
      const { data, error } = await client.api.SubUser(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiSubUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.SubUser>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.SubUser>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiSubUserIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiUserQueryKey() {
  return ['api', '/api/User'] as const
}

export function getApiUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.User.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.User.get>>['error'], null>,
>(options?: Parameters<typeof client.api.User.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.User.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserQueryKey>
  >({
    queryKey: getApiUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.User.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiUser<
  TData = Extract<Awaited<ReturnType<typeof client.api.User.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.User.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.User.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.User.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUserQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectDeleteApiUser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.User.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.User.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.User.delete>[0]
          options?: Parameters<typeof client.api.User.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiValuesIdQueryKey(params: Parameters<typeof client.api.Values>[0]) {
  return ['api', '/api/Values/{id}', params] as const
}

export function getApiValuesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Values>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Values>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.Values>[0],
  options?: Parameters<ReturnType<typeof client.api.Values>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Values>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiValuesIdQueryKey>
  >({
    queryKey: getApiValuesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Values(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiValuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Values>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Values>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.Values>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Values>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiValuesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Values>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiValuesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiValuesInPastIdQueryKey(
  params: Parameters<typeof client.api.ValuesInPast>[0],
  options: Parameters<ReturnType<typeof client.api.ValuesInPast>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ValuesInPast/{id}', params, keyArgs] as const
}

export function getApiValuesInPastIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPast>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPast>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ValuesInPast>[0],
  options: Parameters<ReturnType<typeof client.api.ValuesInPast>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPast>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiValuesInPastIdQueryKey>
  >({
    queryKey: getApiValuesInPastIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .ValuesInPast(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiValuesInPastId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPast>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPast>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.ValuesInPast>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPast>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiValuesInPastIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.ValuesInPast>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiValuesInPastIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiValuesInPastMultipleIdQueryKey(
  params: Parameters<typeof client.api.ValuesInPastMultiple>[0],
  options: Parameters<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ValuesInPastMultiple/{id}', params, keyArgs] as const
}

export function getApiValuesInPastMultipleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ValuesInPastMultiple>[0],
  options: Parameters<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiValuesInPastMultipleIdQueryKey>
  >({
    queryKey: getApiValuesInPastMultipleIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .ValuesInPastMultiple(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiValuesInPastMultipleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.ValuesInPastMultiple>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiValuesInPastMultipleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.ValuesInPastMultiple>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiValuesInPastMultipleIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiVirtualBillingMeterActiveQueryKey() {
  return ['api', '/api/VirtualBillingMeterActive'] as const
}

export function getApiVirtualBillingMeterActiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.VirtualBillingMeterActive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.VirtualBillingMeterActive.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.VirtualBillingMeterActive.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.VirtualBillingMeterActive.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiVirtualBillingMeterActiveQueryKey>
  >({
    queryKey: getApiVirtualBillingMeterActiveQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.VirtualBillingMeterActive.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiVirtualBillingMeterActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.VirtualBillingMeterActive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.VirtualBillingMeterActive.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.VirtualBillingMeterActive.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiVirtualBillingMeterActiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.VirtualBillingMeterActive.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiVirtualBillingMeterActiveQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectPostApiVirtualBillingMeterActive<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.VirtualBillingMeterActive.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiVirtualBillingMeterActiveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiVirtualBillingMeterDeactivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.VirtualBillingMeterDeactivate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiVirtualBillingMeterDeactivateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiVirtualBillingMetersQueryKey() {
  return ['api', '/api/VirtualBillingMeters'] as const
}

export function getApiVirtualBillingMetersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.VirtualBillingMeters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.VirtualBillingMeters.get>>['error'], null>,
>(options?: Parameters<typeof client.api.VirtualBillingMeters.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.VirtualBillingMeters.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiVirtualBillingMetersQueryKey>
  >({
    queryKey: getApiVirtualBillingMetersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.VirtualBillingMeters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiVirtualBillingMeters<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.VirtualBillingMeters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.VirtualBillingMeters.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.VirtualBillingMeters.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiVirtualBillingMetersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.VirtualBillingMeters.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiVirtualBillingMetersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiVirtualMeterCalculateFormulaQueryKey(
  options: Parameters<typeof client.api.VirtualMeterCalculateFormula.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/VirtualMeterCalculateFormula', keyArgs] as const
}

export function getApiVirtualMeterCalculateFormulaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.VirtualMeterCalculateFormula.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.VirtualMeterCalculateFormula.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.VirtualMeterCalculateFormula.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.VirtualMeterCalculateFormula.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiVirtualMeterCalculateFormulaQueryKey>
  >({
    queryKey: getApiVirtualMeterCalculateFormulaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.VirtualMeterCalculateFormula.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiVirtualMeterCalculateFormula<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.VirtualMeterCalculateFormula.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.VirtualMeterCalculateFormula.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.VirtualMeterCalculateFormula.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiVirtualMeterCalculateFormulaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.VirtualMeterCalculateFormula.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiVirtualMeterCalculateFormulaQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getApiVirtualTariffQueryKey() {
  return ['api', '/api/VirtualTariff'] as const
}

export function getApiVirtualTariffQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.VirtualTariff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.VirtualTariff.get>>['error'], null>,
>(options?: Parameters<typeof client.api.VirtualTariff.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.VirtualTariff.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiVirtualTariffQueryKey>
  >({
    queryKey: getApiVirtualTariffQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.VirtualTariff.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiVirtualTariff<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.VirtualTariff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.VirtualTariff.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.VirtualTariff.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiVirtualTariffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.VirtualTariff.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiVirtualTariffQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiVirtualTariffIdQueryKey(
  params: Parameters<typeof client.api.VirtualTariff>[0],
) {
  return ['api', '/api/VirtualTariff/{id}', params] as const
}

export function getApiVirtualTariffIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariff>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariff>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.VirtualTariff>[0],
  options?: Parameters<ReturnType<typeof client.api.VirtualTariff>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariff>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiVirtualTariffIdQueryKey>
  >({
    queryKey: getApiVirtualTariffIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .VirtualTariff(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiVirtualTariffId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariff>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariff>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.VirtualTariff>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariff>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiVirtualTariffIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.VirtualTariff>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiVirtualTariffIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiVirtualTariffConsumptionQueryKey(
  options: Parameters<typeof client.api.VirtualTariffConsumption.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/VirtualTariffConsumption', keyArgs] as const
}

export function getApiVirtualTariffConsumptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.VirtualTariffConsumption.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.VirtualTariffConsumption.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.VirtualTariffConsumption.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.VirtualTariffConsumption.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiVirtualTariffConsumptionQueryKey>
  >({
    queryKey: getApiVirtualTariffConsumptionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.VirtualTariffConsumption.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiVirtualTariffConsumption<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.VirtualTariffConsumption.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.VirtualTariffConsumption.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.VirtualTariffConsumption.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiVirtualTariffConsumptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.VirtualTariffConsumption.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiVirtualTariffConsumptionQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiVirtualTariffsForPropertyIdQueryKey(
  params: Parameters<typeof client.api.VirtualTariffsForProperty>[0],
) {
  return ['api', '/api/VirtualTariffsForProperty/{id}', params] as const
}

export function getApiVirtualTariffsForPropertyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariffsForProperty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariffsForProperty>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.VirtualTariffsForProperty>[0],
  options?: Parameters<ReturnType<typeof client.api.VirtualTariffsForProperty>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariffsForProperty>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiVirtualTariffsForPropertyIdQueryKey>
  >({
    queryKey: getApiVirtualTariffsForPropertyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .VirtualTariffsForProperty(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiVirtualTariffsForPropertyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariffsForProperty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariffsForProperty>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.VirtualTariffsForProperty>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariffsForProperty>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiVirtualTariffsForPropertyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.VirtualTariffsForProperty>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiVirtualTariffsForPropertyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiVirtualTariffsStatusForPropertyIdQueryKey(
  params: Parameters<typeof client.api.VirtualTariffsStatusForProperty>[0],
) {
  return ['api', '/api/VirtualTariffsStatusForProperty/{id}', params] as const
}

export function getApiVirtualTariffsStatusForPropertyIdQueryOptions<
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
  params: Parameters<typeof client.api.VirtualTariffsStatusForProperty>[0],
  options?: Parameters<ReturnType<typeof client.api.VirtualTariffsStatusForProperty>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariffsStatusForProperty>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiVirtualTariffsStatusForPropertyIdQueryKey>
  >({
    queryKey: getApiVirtualTariffsStatusForPropertyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .VirtualTariffsStatusForProperty(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiVirtualTariffsStatusForPropertyId<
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
  params: () => Parameters<typeof client.api.VirtualTariffsStatusForProperty>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.VirtualTariffsStatusForProperty>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiVirtualTariffsStatusForPropertyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.VirtualTariffsStatusForProperty>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiVirtualTariffsStatusForPropertyIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostApiFolderAssign<
  TError = Exclude<Awaited<ReturnType<typeof client.api.folder.assign.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.folder.assign.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.folder.assign.post>[0]
          options: Parameters<typeof client.api.folder.assign.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiFolderAssignMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiFolderSettingsIdQueryKey(
  params: Parameters<typeof client.api.folder.settings>[0],
) {
  return ['api', '/api/folder/settings/{id}', params] as const
}

export function getApiFolderSettingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.folder.settings>[0],
  options?: Parameters<ReturnType<typeof client.api.folder.settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFolderSettingsIdQueryKey>
  >({
    queryKey: getApiFolderSettingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.folder
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiFolderSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.folder.settings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderSettingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.folder.settings>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiFolderSettingsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.folder.settings>[0]) {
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
      const { data, error } = await client.api.folder.settings(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiFolderSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.folder.settings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiFolderSettingsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.folder.settings>[0]) {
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
      const { data, error } = await client.api.folder.settings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiFolderSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.folder.settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.folder.settings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiFolderSettingsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiFolderUserAssign<
  TError = Exclude<Awaited<ReturnType<typeof client.api.folder.user.assign.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiFolderUserAssignMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteApiFolderUserAssign<
  TError = Exclude<Awaited<ReturnType<typeof client.api.folder.user.assign.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiFolderUserAssignMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiOauthAuthorizeQueryKey(
  options: Parameters<typeof client.api.oauth.authorize.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/oauth/authorize', keyArgs] as const
}

export function getApiOauthAuthorizeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.oauth.authorize.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.oauth.authorize.get>>['error'], null>,
>(options: Parameters<typeof client.api.oauth.authorize.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.oauth.authorize.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiOauthAuthorizeQueryKey>
  >({
    queryKey: getApiOauthAuthorizeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.oauth.authorize.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiOauthAuthorize<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.oauth.authorize.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.oauth.authorize.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.oauth.authorize.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOauthAuthorizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.oauth.authorize.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiOauthAuthorizeQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.api.oauth.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiOauthAuthorizeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPicoQueryKey() {
  return ['api', '/api/pico'] as const
}

export function getApiPicoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.pico.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pico.get>>['error'], null>,
>(options?: Parameters<typeof client.api.pico.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.pico.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPicoQueryKey>
  >({
    queryKey: getApiPicoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pico.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPico<
  TData = Extract<Awaited<ReturnType<typeof client.api.pico.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pico.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.pico.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPicoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.pico.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPicoQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiPicoChargingIdQueryKey(
  params: Parameters<typeof client.api.pico.charging>[0],
) {
  return ['api', '/api/pico/charging/{id}', params] as const
}

export function getApiPicoChargingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.charging>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.charging>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pico.charging>[0],
  options?: Parameters<ReturnType<typeof client.api.pico.charging>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pico.charging>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPicoChargingIdQueryKey>
  >({
    queryKey: getApiPicoChargingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pico
        .charging(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPicoChargingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.charging>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.charging>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.pico.charging>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pico.charging>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPicoChargingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pico.charging>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPicoChargingIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiPicoHistoryIdQueryKey(params: Parameters<typeof client.api.pico.history>[0]) {
  return ['api', '/api/pico/history/{id}', params] as const
}

export function getApiPicoHistoryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.history>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.history>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pico.history>[0],
  options?: Parameters<ReturnType<typeof client.api.pico.history>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pico.history>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPicoHistoryIdQueryKey>
  >({
    queryKey: getApiPicoHistoryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pico
        .history(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPicoHistoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.history>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.history>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.pico.history>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pico.history>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPicoHistoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pico.history>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPicoHistoryIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiPicoLoadmanagementgroupQueryKey() {
  return ['api', '/api/pico/loadmanagementgroup'] as const
}

export function getApiPicoLoadmanagementgroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.pico.loadmanagementgroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.pico.loadmanagementgroup.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.pico.loadmanagementgroup.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.pico.loadmanagementgroup.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPicoLoadmanagementgroupQueryKey>
  >({
    queryKey: getApiPicoLoadmanagementgroupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pico.loadmanagementgroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPicoLoadmanagementgroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.pico.loadmanagementgroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.pico.loadmanagementgroup.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.pico.loadmanagementgroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPicoLoadmanagementgroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.pico.loadmanagementgroup.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPicoLoadmanagementgroupQueryOptions<TData, TError>(clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.pico.loadmanagementgroup.current>[0]) {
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
        .current(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiPicoLoadmanagementgroupCurrentSerial<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pico.loadmanagementgroup.current>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pico.loadmanagementgroup.current>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPicoLoadmanagementgroupCurrentSerialMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPicoLoadmanagementgroupIdQueryKey(
  params: Parameters<typeof client.api.pico.loadmanagementgroup>[0],
) {
  return ['api', '/api/pico/loadmanagementgroup/{id}', params] as const
}

export function getApiPicoLoadmanagementgroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.loadmanagementgroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.loadmanagementgroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pico.loadmanagementgroup>[0],
  options?: Parameters<ReturnType<typeof client.api.pico.loadmanagementgroup>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pico.loadmanagementgroup>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPicoLoadmanagementgroupIdQueryKey>
  >({
    queryKey: getApiPicoLoadmanagementgroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pico
        .loadmanagementgroup(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPicoLoadmanagementgroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.loadmanagementgroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.loadmanagementgroup>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.pico.loadmanagementgroup>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pico.loadmanagementgroup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPicoLoadmanagementgroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pico.loadmanagementgroup>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPicoLoadmanagementgroupIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiPicoSettingsIdQueryKey(
  params: Parameters<typeof client.api.pico.settings>[0],
) {
  return ['api', '/api/pico/settings/{id}', params] as const
}

export function getApiPicoSettingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pico.settings>[0],
  options?: Parameters<ReturnType<typeof client.api.pico.settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pico.settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPicoSettingsIdQueryKey>
  >({
    queryKey: getApiPicoSettingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pico
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPicoSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.settings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.pico.settings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pico.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPicoSettingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pico.settings>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPicoSettingsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.pico.tryenablecablelock>[0]) {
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
      const { data, error } = await client.api.pico.tryenablecablelock(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiPicoTryenablecablelockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pico.tryenablecablelock>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pico.tryenablecablelock>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPicoTryenablecablelockIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
