import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getClaimsKey() {
  return ['claims'] as const
}

export function getDevicesKey() {
  return ['devices'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPutClaimsClaimCodeMutationKey() {
  return ['claims', '/claims/{claimCode}', 'PUT'] as const
}

export function getPutClaimsClaimCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.claims>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.claims>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.claims>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.claims>['put']>[0]
      options?: Parameters<ReturnType<typeof client.claims>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClaimsClaimCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.claims(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutClaimsClaimCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.claims>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.claims>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.claims>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.claims>['put']>[0]
          options?: Parameters<ReturnType<typeof client.claims>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutClaimsClaimCodeMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDevicesDeviceIdQueryKey(params: Parameters<typeof client.devices>[0]) {
  return ['devices', '/devices/{deviceId}', params] as const
}

export function getDevicesDeviceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesDeviceIdQueryKey>
  >({
    queryKey: getDevicesDeviceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDevicesDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.devices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesDeviceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDevicesDeviceIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutDevicesDeviceIdFinalizeClaimMutationKey() {
  return ['devices', '/devices/{deviceId}/finalize-claim', 'PUT'] as const
}

export function getPutDevicesDeviceIdFinalizeClaimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['finalize-claim']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['finalize-claim']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.devices>['finalize-claim']['put']>[0]
      options?: Parameters<ReturnType<typeof client.devices>['finalize-claim']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDevicesDeviceIdFinalizeClaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices(params)['finalize-claim'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDevicesDeviceIdFinalizeClaim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['finalize-claim']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.devices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['finalize-claim']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.devices>['finalize-claim']['put']>[0]
          options?: Parameters<ReturnType<typeof client.devices>['finalize-claim']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDevicesDeviceIdFinalizeClaimMutationOptions<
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

export function getDevicesDeviceIdMethodsQueryKey(params: Parameters<typeof client.devices>[0]) {
  return ['devices', '/devices/{deviceId}/methods', params] as const
}

export function getDevicesDeviceIdMethodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['methods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['methods']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['methods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesDeviceIdMethodsQueryKey>
  >({
    queryKey: getDevicesDeviceIdMethodsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .methods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDevicesDeviceIdMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['methods']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.devices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['methods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesDeviceIdMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['methods']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDevicesDeviceIdMethodsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostDevicesDeviceIdMethodsMutationKey() {
  return ['devices', '/devices/{deviceId}/methods', 'POST'] as const
}

export function getPostDevicesDeviceIdMethodsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['methods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['methods']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.devices>['methods']['post']>[0]
      options?: Parameters<ReturnType<typeof client.devices>['methods']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevicesDeviceIdMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices(params).methods.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDevicesDeviceIdMethods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['methods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.devices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['methods']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.devices>['methods']['post']>[0]
          options?: Parameters<ReturnType<typeof client.devices>['methods']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDevicesDeviceIdMethodsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutDevicesDeviceIdInitiateClaimMutationKey() {
  return ['devices', '/devices/{deviceId}/initiate-claim', 'PUT'] as const
}

export function getPutDevicesDeviceIdInitiateClaimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['initiate-claim']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['initiate-claim']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.devices>['initiate-claim']['put']>[0]
      options?: Parameters<ReturnType<typeof client.devices>['initiate-claim']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDevicesDeviceIdInitiateClaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices(params)['initiate-claim'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDevicesDeviceIdInitiateClaim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['initiate-claim']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.devices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['initiate-claim']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.devices>['initiate-claim']['put']>[0]
          options?: Parameters<ReturnType<typeof client.devices>['initiate-claim']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDevicesDeviceIdInitiateClaimMutationOptions<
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

export function getDevicesDeviceIdEventsFromTimeStampToTimeStampQueryKey(
  params: Parameters<typeof client.devices>[0],
  options: Parameters<
    ReturnType<typeof client.devices>['events#fromTimeStamp&toTimeStamp']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'devices',
    '/devices/{deviceId}/events#fromTimeStamp&toTimeStamp',
    params,
    keyArgs,
  ] as const
}

export function getDevicesDeviceIdEventsFromTimeStampToTimeStampQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['events#fromTimeStamp&toTimeStamp']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['events#fromTimeStamp&toTimeStamp']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options: Parameters<
    ReturnType<typeof client.devices>['events#fromTimeStamp&toTimeStamp']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.devices>['events#fromTimeStamp&toTimeStamp']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesDeviceIdEventsFromTimeStampToTimeStampQueryKey>
  >({
    queryKey: getDevicesDeviceIdEventsFromTimeStampToTimeStampQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        ['events#fromTimeStamp&toTimeStamp'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function injectDevicesDeviceIdEventsFromTimeStampToTimeStamp<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['events#fromTimeStamp&toTimeStamp']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['events#fromTimeStamp&toTimeStamp']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.devices>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['events#fromTimeStamp&toTimeStamp']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesDeviceIdEventsFromTimeStampToTimeStampQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.devices>['events#fromTimeStamp&toTimeStamp']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDevicesDeviceIdEventsFromTimeStampToTimeStampQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDevicesQueryKey(options?: Parameters<typeof client.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices', keyArgs] as const
}

export function getDevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.get>>['error'], null>,
>(options?: Parameters<typeof client.devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesQueryKey>
  >({
    queryKey: getDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDevices<
  TData = Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.devices.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resource-arn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resource-arn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutDevicesDeviceIdUnclaimMutationKey() {
  return ['devices', '/devices/{deviceId}/unclaim', 'PUT'] as const
}

export function getPutDevicesDeviceIdUnclaimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['unclaim']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['unclaim']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.devices>['unclaim']['put']>[0]
      options?: Parameters<ReturnType<typeof client.devices>['unclaim']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDevicesDeviceIdUnclaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices(params).unclaim.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDevicesDeviceIdUnclaim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['unclaim']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.devices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['unclaim']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.devices>['unclaim']['put']>[0]
          options?: Parameters<ReturnType<typeof client.devices>['unclaim']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDevicesDeviceIdUnclaimMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutDevicesDeviceIdStateMutationKey() {
  return ['devices', '/devices/{deviceId}/state', 'PUT'] as const
}

export function getPutDevicesDeviceIdStateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['state']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['state']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.devices>['state']['put']>[0]
      options?: Parameters<ReturnType<typeof client.devices>['state']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDevicesDeviceIdStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices(params).state.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDevicesDeviceIdState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['state']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.devices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['state']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.devices>['state']['put']>[0]
          options?: Parameters<ReturnType<typeof client.devices>['state']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDevicesDeviceIdStateMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
