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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1CustomersQueryKey(options?: Parameters<typeof client.v1.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/customers', keyArgs] as const
}

export function getV1CustomersQueryOptions(
  options?: Parameters<typeof client.v1.customers.get>[0],
) {
  return {
    queryKey: getV1CustomersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Customers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.customers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.customers.get>>, { error: null }>['data'],
          ReturnType<typeof getV1CustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CustomersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.customers.get({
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

export function getPostV1PartnersMetadataOwnerIdDevicesDeviceIdMetadataMutationKey() {
  return ['v1', '/v1/partners/{metadataOwnerId}/devices/{deviceId}/metadata', 'POST'] as const
}

export function getPostV1PartnersMetadataOwnerIdDevicesDeviceIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.partners>['devices']>['metadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.partners>['devices']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.partners>['devices']>['metadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.partners>['devices']>['metadata']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.partners>['devices']>['metadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PartnersMetadataOwnerIdDevicesDeviceIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .partners(toValue(params))
        .devices(toValue(params2))
        .metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PartnersMetadataOwnerIdDevicesDeviceIdMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.partners>['devices']>['metadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.partners>['devices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.partners>['devices']>['metadata']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.partners>['devices']>['metadata']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.partners>['devices']>['metadata']['post']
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
  const mutationDefaults = getPostV1PartnersMetadataOwnerIdDevicesDeviceIdMetadataMutationOptions<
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

export function getV1PartnersPartnerIdCustomersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.partners>['customers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/partners/{partnerId}/customers', toValue(params), keyArgs] as const
}

export function getV1PartnersPartnerIdCustomersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.partners>['customers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PartnersPartnerIdCustomersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .partners(toValue(params))
        .customers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PartnersPartnerIdCustomers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.partners>['customers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partners>['customers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.partners>['customers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.partners>['customers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PartnersPartnerIdCustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.partners>['customers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PartnersPartnerIdCustomersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .partners(toValue(params))
          .customers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1PartnersPartnerIdDevicesClaimMutationKey() {
  return ['v1', '/v1/partners/{partnerId}/devices:claim', 'POST'] as const
}

export function getPostV1PartnersPartnerIdDevicesClaimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partners>['devices:claim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.partners>['devices:claim']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.partners>['devices:claim']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.partners>['devices:claim']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PartnersPartnerIdDevicesClaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .partners(toValue(params))
        ['devices:claim'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PartnersPartnerIdDevicesClaim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partners>['devices:claim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.partners>['devices:claim']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.partners>['devices:claim']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.partners>['devices:claim']['post']>[1]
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
  const mutationDefaults = getPostV1PartnersPartnerIdDevicesClaimMutationOptions<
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

export function getPostV1PartnersPartnerIdDevicesClaimAsyncMutationKey() {
  return ['v1', '/v1/partners/{partnerId}/devices:claimAsync', 'POST'] as const
}

export function getPostV1PartnersPartnerIdDevicesClaimAsyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.partners>['devices:claimAsync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.partners>['devices:claimAsync']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.partners>['devices:claimAsync']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.partners>['devices:claimAsync']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PartnersPartnerIdDevicesClaimAsyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .partners(toValue(params))
        ['devices:claimAsync'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PartnersPartnerIdDevicesClaimAsync<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.partners>['devices:claimAsync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.partners>['devices:claimAsync']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.partners>['devices:claimAsync']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.partners>['devices:claimAsync']['post']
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
  const mutationDefaults = getPostV1PartnersPartnerIdDevicesClaimAsyncMutationOptions<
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

export function getPostV1PartnersPartnerIdDevicesFindByIdentifierMutationKey() {
  return ['v1', '/v1/partners/{partnerId}/devices:findByIdentifier', 'POST'] as const
}

export function getPostV1PartnersPartnerIdDevicesFindByIdentifierMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.partners>['devices:findByIdentifier']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.partners>['devices:findByIdentifier']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.partners>['devices:findByIdentifier']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.partners>['devices:findByIdentifier']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PartnersPartnerIdDevicesFindByIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .partners(toValue(params))
        ['devices:findByIdentifier'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PartnersPartnerIdDevicesFindByIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.partners>['devices:findByIdentifier']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.partners>['devices:findByIdentifier']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.partners>['devices:findByIdentifier']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.partners>['devices:findByIdentifier']['post']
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
  const mutationDefaults = getPostV1PartnersPartnerIdDevicesFindByIdentifierMutationOptions<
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

export function getPostV1PartnersPartnerIdDevicesFindByOwnerMutationKey() {
  return ['v1', '/v1/partners/{partnerId}/devices:findByOwner', 'POST'] as const
}

export function getPostV1PartnersPartnerIdDevicesFindByOwnerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.partners>['devices:findByOwner']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.partners>['devices:findByOwner']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.partners>['devices:findByOwner']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.partners>['devices:findByOwner']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PartnersPartnerIdDevicesFindByOwnerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .partners(toValue(params))
        ['devices:findByOwner'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PartnersPartnerIdDevicesFindByOwner<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.partners>['devices:findByOwner']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.partners>['devices:findByOwner']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.partners>['devices:findByOwner']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.partners>['devices:findByOwner']['post']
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
  const mutationDefaults = getPostV1PartnersPartnerIdDevicesFindByOwnerMutationOptions<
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

export function getPostV1PartnersPartnerIdDevicesUnclaimMutationKey() {
  return ['v1', '/v1/partners/{partnerId}/devices:unclaim', 'POST'] as const
}

export function getPostV1PartnersPartnerIdDevicesUnclaimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partners>['devices:unclaim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.partners>['devices:unclaim']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.partners>['devices:unclaim']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.partners>['devices:unclaim']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PartnersPartnerIdDevicesUnclaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .partners(toValue(params))
        ['devices:unclaim'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PartnersPartnerIdDevicesUnclaim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partners>['devices:unclaim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.partners>['devices:unclaim']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.partners>['devices:unclaim']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.partners>['devices:unclaim']['post']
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
  const mutationDefaults = getPostV1PartnersPartnerIdDevicesUnclaimMutationOptions<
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

export function getPostV1PartnersPartnerIdDevicesUnclaimAsyncMutationKey() {
  return ['v1', '/v1/partners/{partnerId}/devices:unclaimAsync', 'POST'] as const
}

export function getPostV1PartnersPartnerIdDevicesUnclaimAsyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.partners>['devices:unclaimAsync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.partners>['devices:unclaimAsync']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.partners>['devices:unclaimAsync']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.partners>['devices:unclaimAsync']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PartnersPartnerIdDevicesUnclaimAsyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .partners(toValue(params))
        ['devices:unclaimAsync'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PartnersPartnerIdDevicesUnclaimAsync<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.partners>['devices:unclaimAsync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.partners>['devices:unclaimAsync']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.partners>['devices:unclaimAsync']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.partners>['devices:unclaimAsync']['post']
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
  const mutationDefaults = getPostV1PartnersPartnerIdDevicesUnclaimAsyncMutationOptions<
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

export function getPostV1PartnersPartnerIdDevicesUpdateMetadataAsyncMutationKey() {
  return ['v1', '/v1/partners/{partnerId}/devices:updateMetadataAsync', 'POST'] as const
}

export function getPostV1PartnersPartnerIdDevicesUpdateMetadataAsyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.partners>['devices:updateMetadataAsync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.partners>['devices:updateMetadataAsync']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.partners>['devices:updateMetadataAsync']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.partners>['devices:updateMetadataAsync']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PartnersPartnerIdDevicesUpdateMetadataAsyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .partners(toValue(params))
        ['devices:updateMetadataAsync'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PartnersPartnerIdDevicesUpdateMetadataAsync<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.partners>['devices:updateMetadataAsync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.partners>['devices:updateMetadataAsync']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.partners>['devices:updateMetadataAsync']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.partners>['devices:updateMetadataAsync']['post']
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
  const mutationDefaults = getPostV1PartnersPartnerIdDevicesUpdateMetadataAsyncMutationOptions<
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

export function getV1NameQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return ['v1', '/v1/{name}', toValue(params)] as const
}

export function getV1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'DELETE'] as const
}

export function getDeleteV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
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
  const mutationDefaults = getDeleteV1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'PATCH'] as const
}

export function getPatchV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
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
  const mutationDefaults = getPatchV1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ParentConfigurationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
) {
  return ['v1', '/v1/{parent}/configurations', toValue(params)] as const
}

export function getV1ParentConfigurationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['configurations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentConfigurationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .configurations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentConfigurations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['configurations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['configurations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['configurations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentConfigurationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['configurations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentConfigurationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .configurations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ParentConfigurationsMutationKey() {
  return ['v1', '/v1/{parent}/configurations', 'POST'] as const
}

export function getPostV1ParentConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['configurations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['configurations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['configurations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['configurations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).configurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentConfigurations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['configurations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['configurations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['configurations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['configurations']['post']>[1]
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
  const mutationDefaults = getPostV1ParentConfigurationsMutationOptions<TError, TOnMutateResult>(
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

export function getV1ParentCustomersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['customers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/customers', toValue(params), keyArgs] as const
}

export function getV1ParentCustomersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['customers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentCustomersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .customers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentCustomers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['customers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['customers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['customers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['customers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentCustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['customers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentCustomersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .customers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ParentCustomersMutationKey() {
  return ['v1', '/v1/{parent}/customers', 'POST'] as const
}

export function getPostV1ParentCustomersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['customers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['customers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['customers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['customers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentCustomers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['customers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['customers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['customers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['customers']['post']>[1]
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
  const mutationDefaults = getPostV1ParentCustomersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ParentDevicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/devices', toValue(params), keyArgs] as const
}

export function getV1ParentDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['devices']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentDevicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['devices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['devices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentDevicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .devices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ParentDevicesApplyConfigurationMutationKey() {
  return ['v1', '/v1/{parent}/devices:applyConfiguration', 'POST'] as const
}

export function getPostV1ParentDevicesApplyConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['devices:applyConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['devices:applyConfiguration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['devices:applyConfiguration']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['devices:applyConfiguration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentDevicesApplyConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(toValue(params))
        ['devices:applyConfiguration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentDevicesApplyConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['devices:applyConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['devices:applyConfiguration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['devices:applyConfiguration']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1>['devices:applyConfiguration']['post']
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
  const mutationDefaults = getPostV1ParentDevicesApplyConfigurationMutationOptions<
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

export function getPostV1ParentDevicesRemoveConfigurationMutationKey() {
  return ['v1', '/v1/{parent}/devices:removeConfiguration', 'POST'] as const
}

export function getPostV1ParentDevicesRemoveConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['devices:removeConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['devices:removeConfiguration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['devices:removeConfiguration']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['devices:removeConfiguration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentDevicesRemoveConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(toValue(params))
        ['devices:removeConfiguration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentDevicesRemoveConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['devices:removeConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1>['devices:removeConfiguration']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['devices:removeConfiguration']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1>['devices:removeConfiguration']['post']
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
  const mutationDefaults = getPostV1ParentDevicesRemoveConfigurationMutationOptions<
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

export function getPostV1ParentDevicesUnclaimMutationKey() {
  return ['v1', '/v1/{parent}/devices:unclaim', 'POST'] as const
}

export function getPostV1ParentDevicesUnclaimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['devices:unclaim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['devices:unclaim']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['devices:unclaim']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['devices:unclaim']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentDevicesUnclaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(toValue(params))
        ['devices:unclaim'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentDevicesUnclaim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['devices:unclaim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['devices:unclaim']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['devices:unclaim']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['devices:unclaim']['post']>[1]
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
  const mutationDefaults = getPostV1ParentDevicesUnclaimMutationOptions<TError, TOnMutateResult>(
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

export function getV1ParentDpcsQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return ['v1', '/v1/{parent}/dpcs', toValue(params)] as const
}

export function getV1ParentDpcsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['dpcs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentDpcsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .dpcs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentDpcs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dpcs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['dpcs']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['dpcs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['dpcs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentDpcsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['dpcs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentDpcsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .dpcs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ParentVendorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['vendors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/vendors', toValue(params), keyArgs] as const
}

export function getV1ParentVendorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['vendors']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentVendorsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .vendors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentVendors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['vendors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['vendors']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['vendors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['vendors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentVendorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['vendors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentVendorsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .vendors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
