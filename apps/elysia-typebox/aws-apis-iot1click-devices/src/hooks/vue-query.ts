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
>(params: MaybeRefOrGetter<Parameters<typeof client.claims>[0]>) {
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
      const { data, error } = await client.claims(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClaimsClaimCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.claims>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.claims>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutClaimsClaimCodeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDevicesDeviceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
) {
  return ['devices', '/devices/{deviceId}', toValue(params)] as const
}

export function getDevicesDeviceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.devices>['get']>[0],
) {
  return {
    queryKey: computed(() => getDevicesDeviceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .devices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDevicesDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDevicesDeviceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDevicesDeviceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .devices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>) {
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
      const { data, error } = await client
        .devices(toValue(params))
        ['finalize-claim'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDevicesDeviceIdFinalizeClaim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['finalize-claim']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDevicesDeviceIdFinalizeClaimMutationOptions<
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

export function getDevicesDeviceIdMethodsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
) {
  return ['devices', '/devices/{deviceId}/methods', toValue(params)] as const
}

export function getDevicesDeviceIdMethodsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.devices>['methods']['get']>[0],
) {
  return {
    queryKey: computed(() => getDevicesDeviceIdMethodsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .devices(toValue(params))
        .methods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDevicesDeviceIdMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['methods']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.devices>['methods']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.devices>['methods']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDevicesDeviceIdMethodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['methods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDevicesDeviceIdMethodsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .devices(toValue(params))
          .methods.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>) {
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
      const { data, error } = await client.devices(toValue(params)).methods.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDevicesDeviceIdMethods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['methods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDevicesDeviceIdMethodsMutationOptions<TError, TOnMutateResult>(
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

export function getPutDevicesDeviceIdInitiateClaimMutationKey() {
  return ['devices', '/devices/{deviceId}/initiate-claim', 'PUT'] as const
}

export function getPutDevicesDeviceIdInitiateClaimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['initiate-claim']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>) {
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
      const { data, error } = await client
        .devices(toValue(params))
        ['initiate-claim'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDevicesDeviceIdInitiateClaim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['initiate-claim']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDevicesDeviceIdInitiateClaimMutationOptions<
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

export function getDevicesDeviceIdEventsFromTimeStampToTimeStampQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options: Parameters<
    ReturnType<typeof client.devices>['events#fromTimeStamp&toTimeStamp']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'devices',
    '/devices/{deviceId}/events#fromTimeStamp&toTimeStamp',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDevicesDeviceIdEventsFromTimeStampToTimeStampQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options: Parameters<
    ReturnType<typeof client.devices>['events#fromTimeStamp&toTimeStamp']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDevicesDeviceIdEventsFromTimeStampToTimeStampQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .devices(toValue(params))
        ['events#fromTimeStamp&toTimeStamp'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useDevicesDeviceIdEventsFromTimeStampToTimeStamp<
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.devices>['events#fromTimeStamp&toTimeStamp']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.devices>['events#fromTimeStamp&toTimeStamp']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDevicesDeviceIdEventsFromTimeStampToTimeStampQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.devices>['events#fromTimeStamp&toTimeStamp']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDevicesDeviceIdEventsFromTimeStampToTimeStampQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .devices(toValue(params))
          ['events#fromTimeStamp&toTimeStamp'].get({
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

export function getDevicesQueryKey(options?: Parameters<typeof client.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices', keyArgs] as const
}

export function getDevicesQueryOptions(options?: Parameters<typeof client.devices.get>[0]) {
  return {
    queryKey: getDevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDevices<
  TData = Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
          ReturnType<typeof getDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.devices.get({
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

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resource-arn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resource-arn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>) {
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
      const { data, error } = await client.devices(toValue(params)).unclaim.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDevicesDeviceIdUnclaim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['unclaim']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDevicesDeviceIdUnclaimMutationOptions<TError, TOnMutateResult>(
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

export function getPutDevicesDeviceIdStateMutationKey() {
  return ['devices', '/devices/{deviceId}/state', 'PUT'] as const
}

export function getPutDevicesDeviceIdStateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['state']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>) {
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
      const { data, error } = await client.devices(toValue(params)).state.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDevicesDeviceIdState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['state']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDevicesDeviceIdStateMutationOptions<TError, TOnMutateResult>(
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
