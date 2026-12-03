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

export function getAuthKey() {
  return ['auth'] as const
}

export function getDataSourcesKey() {
  return ['data-sources'] as const
}

export function getEntitiesKey() {
  return ['entities'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getInfoKey() {
  return ['info'] as const
}

export function getInfraKey() {
  return ['infra'] as const
}

export function getMicroSegKey() {
  return ['micro-seg'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getPostAuthTokenMutationKey() {
  return ['auth', '/auth/token', 'POST'] as const
}

export function getPostAuthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.token.post>[0]
      options?: Parameters<typeof client.auth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.token.post>[0]
            options?: Parameters<typeof client.auth.token.post>[1]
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
  const mutationDefaults = getPostAuthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthTokenMutationKey() {
  return ['auth', '/auth/token', 'DELETE'] as const
}

export function getDeleteAuthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.token.delete>[0]
      options?: Parameters<typeof client.auth.token.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.token.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.token.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.auth.token.delete>[0]
            options?: Parameters<typeof client.auth.token.delete>[1]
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
  const mutationDefaults = getDeleteAuthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataSourcesAristaSwitchesQueryKey() {
  return ['data-sources', '/data-sources/arista-switches'] as const
}

export function getDataSourcesAristaSwitchesQueryOptions(
  options?: Parameters<(typeof client)['data-sources']['arista-switches']['get']>[0],
) {
  return {
    queryKey: getDataSourcesAristaSwitchesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']['arista-switches'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesAristaSwitches<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesAristaSwitchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['arista-switches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataSourcesAristaSwitchesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']['arista-switches'].get({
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

export function getPostDataSourcesAristaSwitchesMutationKey() {
  return ['data-sources', '/data-sources/arista-switches', 'POST'] as const
}

export function getPostDataSourcesAristaSwitchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['arista-switches']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['arista-switches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesAristaSwitchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['arista-switches'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesAristaSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['data-sources']['arista-switches']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['arista-switches']['post']>[1]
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
  const mutationDefaults = getPostDataSourcesAristaSwitchesMutationOptions<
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

export function getDataSourcesAristaSwitchesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>,
) {
  return ['data-sources', '/data-sources/arista-switches/{id}', toValue(params)] as const
}

export function getDataSourcesAristaSwitchesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataSourcesAristaSwitchesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['arista-switches'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesAristaSwitchesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesAristaSwitchesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesAristaSwitchesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['arista-switches'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesAristaSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/arista-switches/{id}', 'PUT'] as const
}

export function getPutDataSourcesAristaSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesAristaSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['arista-switches'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesAristaSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['put']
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
  const mutationDefaults = getPutDataSourcesAristaSwitchesIdMutationOptions<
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

export function getDeleteDataSourcesAristaSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/arista-switches/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesAristaSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesAristaSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['arista-switches'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataSourcesAristaSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']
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
  const mutationDefaults = getDeleteDataSourcesAristaSwitchesIdMutationOptions<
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

export function getPostDataSourcesAristaSwitchesIdDisableMutationKey() {
  return ['data-sources', '/data-sources/arista-switches/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesAristaSwitchesIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesAristaSwitchesIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['arista-switches'](toValue(params))
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesAristaSwitchesIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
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
  const mutationDefaults = getPostDataSourcesAristaSwitchesIdDisableMutationOptions<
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

export function getPostDataSourcesAristaSwitchesIdEnableMutationKey() {
  return ['data-sources', '/data-sources/arista-switches/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesAristaSwitchesIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesAristaSwitchesIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['arista-switches'](toValue(params))
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesAristaSwitchesIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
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
  const mutationDefaults = getPostDataSourcesAristaSwitchesIdEnableMutationOptions<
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

export function getDataSourcesAristaSwitchesIdSnmpConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>,
) {
  return [
    'data-sources',
    '/data-sources/arista-switches/{id}/snmp-config',
    toValue(params),
  ] as const
}

export function getDataSourcesAristaSwitchesIdSnmpConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDataSourcesAristaSwitchesIdSnmpConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['arista-switches'](toValue(params))
        ['snmp-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesAristaSwitchesIdSnmpConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesAristaSwitchesIdSnmpConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesAristaSwitchesIdSnmpConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['arista-switches'](toValue(params))
          ['snmp-config'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesAristaSwitchesIdSnmpConfigMutationKey() {
  return ['data-sources', '/data-sources/arista-switches/{id}/snmp-config', 'PUT'] as const
}

export function getPutDataSourcesAristaSwitchesIdSnmpConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesAristaSwitchesIdSnmpConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['arista-switches'](toValue(params))
        ['snmp-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesAristaSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['arista-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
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
  const mutationDefaults = getPutDataSourcesAristaSwitchesIdSnmpConfigMutationOptions<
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

export function getDataSourcesBrocadeSwitchesQueryKey() {
  return ['data-sources', '/data-sources/brocade-switches'] as const
}

export function getDataSourcesBrocadeSwitchesQueryOptions(
  options?: Parameters<(typeof client)['data-sources']['brocade-switches']['get']>[0],
) {
  return {
    queryKey: getDataSourcesBrocadeSwitchesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']['brocade-switches'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesBrocadeSwitches<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesBrocadeSwitchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['brocade-switches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataSourcesBrocadeSwitchesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']['brocade-switches'].get({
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

export function getPostDataSourcesBrocadeSwitchesMutationKey() {
  return ['data-sources', '/data-sources/brocade-switches', 'POST'] as const
}

export function getPostDataSourcesBrocadeSwitchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['brocade-switches']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['brocade-switches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesBrocadeSwitchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['brocade-switches'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesBrocadeSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['data-sources']['brocade-switches']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['brocade-switches']['post']>[1]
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
  const mutationDefaults = getPostDataSourcesBrocadeSwitchesMutationOptions<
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

export function getDataSourcesBrocadeSwitchesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>,
) {
  return ['data-sources', '/data-sources/brocade-switches/{id}', toValue(params)] as const
}

export function getDataSourcesBrocadeSwitchesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataSourcesBrocadeSwitchesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['brocade-switches'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesBrocadeSwitchesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesBrocadeSwitchesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesBrocadeSwitchesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['brocade-switches'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesBrocadeSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/brocade-switches/{id}', 'PUT'] as const
}

export function getPutDataSourcesBrocadeSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesBrocadeSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['brocade-switches'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesBrocadeSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']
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
  const mutationDefaults = getPutDataSourcesBrocadeSwitchesIdMutationOptions<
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

export function getDeleteDataSourcesBrocadeSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/brocade-switches/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesBrocadeSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesBrocadeSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['brocade-switches'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataSourcesBrocadeSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']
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
  const mutationDefaults = getDeleteDataSourcesBrocadeSwitchesIdMutationOptions<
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

export function getPostDataSourcesBrocadeSwitchesIdDisableMutationKey() {
  return ['data-sources', '/data-sources/brocade-switches/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesBrocadeSwitchesIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesBrocadeSwitchesIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['brocade-switches'](toValue(params))
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesBrocadeSwitchesIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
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
  const mutationDefaults = getPostDataSourcesBrocadeSwitchesIdDisableMutationOptions<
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

export function getPostDataSourcesBrocadeSwitchesIdEnableMutationKey() {
  return ['data-sources', '/data-sources/brocade-switches/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesBrocadeSwitchesIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesBrocadeSwitchesIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['brocade-switches'](toValue(params))
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesBrocadeSwitchesIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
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
  const mutationDefaults = getPostDataSourcesBrocadeSwitchesIdEnableMutationOptions<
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

export function getDataSourcesBrocadeSwitchesIdSnmpConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>,
) {
  return [
    'data-sources',
    '/data-sources/brocade-switches/{id}/snmp-config',
    toValue(params),
  ] as const
}

export function getDataSourcesBrocadeSwitchesIdSnmpConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDataSourcesBrocadeSwitchesIdSnmpConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['brocade-switches'](toValue(params))
        ['snmp-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesBrocadeSwitchesIdSnmpConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['data-sources']['brocade-switches']
                >['snmp-config']['get']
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
                  (typeof client)['data-sources']['brocade-switches']
                >['snmp-config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesBrocadeSwitchesIdSnmpConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesBrocadeSwitchesIdSnmpConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['brocade-switches'](toValue(params))
          ['snmp-config'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesBrocadeSwitchesIdSnmpConfigMutationKey() {
  return ['data-sources', '/data-sources/brocade-switches/{id}/snmp-config', 'PUT'] as const
}

export function getPutDataSourcesBrocadeSwitchesIdSnmpConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesBrocadeSwitchesIdSnmpConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['brocade-switches'](toValue(params))
        ['snmp-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesBrocadeSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['brocade-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['data-sources']['brocade-switches']
                >['snmp-config']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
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
  const mutationDefaults = getPutDataSourcesBrocadeSwitchesIdSnmpConfigMutationOptions<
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

export function getDataSourcesCheckpointFirewallsQueryKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls'] as const
}

export function getDataSourcesCheckpointFirewallsQueryOptions(
  options?: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['get']>[0],
) {
  return {
    queryKey: getDataSourcesCheckpointFirewallsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']['checkpoint-firewalls'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesCheckpointFirewalls<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesCheckpointFirewallsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataSourcesCheckpointFirewallsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']['checkpoint-firewalls'].get({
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

export function getPostDataSourcesCheckpointFirewallsMutationKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls', 'POST'] as const
}

export function getPostDataSourcesCheckpointFirewallsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesCheckpointFirewallsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['checkpoint-firewalls'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesCheckpointFirewalls<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['post']>[1]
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
  const mutationDefaults = getPostDataSourcesCheckpointFirewallsMutationOptions<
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

export function getDataSourcesCheckpointFirewallsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0]>,
) {
  return ['data-sources', '/data-sources/checkpoint-firewalls/{id}', toValue(params)] as const
}

export function getDataSourcesCheckpointFirewallsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDataSourcesCheckpointFirewallsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['checkpoint-firewalls'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesCheckpointFirewallsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesCheckpointFirewallsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesCheckpointFirewallsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['checkpoint-firewalls'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesCheckpointFirewallsIdMutationKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls/{id}', 'PUT'] as const
}

export function getPutDataSourcesCheckpointFirewallsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesCheckpointFirewallsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['checkpoint-firewalls'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesCheckpointFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']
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
  const mutationDefaults = getPutDataSourcesCheckpointFirewallsIdMutationOptions<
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

export function getDeleteDataSourcesCheckpointFirewallsIdMutationKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesCheckpointFirewallsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesCheckpointFirewallsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['checkpoint-firewalls'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataSourcesCheckpointFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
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
  const mutationDefaults = getDeleteDataSourcesCheckpointFirewallsIdMutationOptions<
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

export function getPostDataSourcesCheckpointFirewallsIdDisableMutationKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesCheckpointFirewallsIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesCheckpointFirewallsIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['checkpoint-firewalls'](toValue(params))
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesCheckpointFirewallsIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['data-sources']['checkpoint-firewalls']
                >['disable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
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
  const mutationDefaults = getPostDataSourcesCheckpointFirewallsIdDisableMutationOptions<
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

export function getPostDataSourcesCheckpointFirewallsIdEnableMutationKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesCheckpointFirewallsIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesCheckpointFirewallsIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['checkpoint-firewalls'](toValue(params))
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesCheckpointFirewallsIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['data-sources']['checkpoint-firewalls']
                >['enable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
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
  const mutationDefaults = getPostDataSourcesCheckpointFirewallsIdEnableMutationOptions<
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

export function getDataSourcesCiscoSwitchesQueryKey() {
  return ['data-sources', '/data-sources/cisco-switches'] as const
}

export function getDataSourcesCiscoSwitchesQueryOptions(
  options?: Parameters<(typeof client)['data-sources']['cisco-switches']['get']>[0],
) {
  return {
    queryKey: getDataSourcesCiscoSwitchesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']['cisco-switches'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesCiscoSwitches<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesCiscoSwitchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['cisco-switches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataSourcesCiscoSwitchesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']['cisco-switches'].get({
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

export function getPostDataSourcesCiscoSwitchesMutationKey() {
  return ['data-sources', '/data-sources/cisco-switches', 'POST'] as const
}

export function getPostDataSourcesCiscoSwitchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['cisco-switches']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['cisco-switches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesCiscoSwitchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['cisco-switches'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesCiscoSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['data-sources']['cisco-switches']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['cisco-switches']['post']>[1]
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
  const mutationDefaults = getPostDataSourcesCiscoSwitchesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataSourcesCiscoSwitchesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>,
) {
  return ['data-sources', '/data-sources/cisco-switches/{id}', toValue(params)] as const
}

export function getDataSourcesCiscoSwitchesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataSourcesCiscoSwitchesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['cisco-switches'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesCiscoSwitchesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesCiscoSwitchesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesCiscoSwitchesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['cisco-switches'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesCiscoSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/cisco-switches/{id}', 'PUT'] as const
}

export function getPutDataSourcesCiscoSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesCiscoSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['cisco-switches'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesCiscoSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']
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
  const mutationDefaults = getPutDataSourcesCiscoSwitchesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDataSourcesCiscoSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/cisco-switches/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesCiscoSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesCiscoSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['cisco-switches'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataSourcesCiscoSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']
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
  const mutationDefaults = getDeleteDataSourcesCiscoSwitchesIdMutationOptions<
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

export function getPostDataSourcesCiscoSwitchesIdDisableMutationKey() {
  return ['data-sources', '/data-sources/cisco-switches/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesCiscoSwitchesIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesCiscoSwitchesIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['cisco-switches'](toValue(params))
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesCiscoSwitchesIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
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
  const mutationDefaults = getPostDataSourcesCiscoSwitchesIdDisableMutationOptions<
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

export function getPostDataSourcesCiscoSwitchesIdEnableMutationKey() {
  return ['data-sources', '/data-sources/cisco-switches/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesCiscoSwitchesIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesCiscoSwitchesIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['cisco-switches'](toValue(params))
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesCiscoSwitchesIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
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
  const mutationDefaults = getPostDataSourcesCiscoSwitchesIdEnableMutationOptions<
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

export function getDataSourcesCiscoSwitchesIdSnmpConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>,
) {
  return ['data-sources', '/data-sources/cisco-switches/{id}/snmp-config', toValue(params)] as const
}

export function getDataSourcesCiscoSwitchesIdSnmpConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDataSourcesCiscoSwitchesIdSnmpConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['cisco-switches'](toValue(params))
        ['snmp-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesCiscoSwitchesIdSnmpConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesCiscoSwitchesIdSnmpConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesCiscoSwitchesIdSnmpConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['cisco-switches'](toValue(params))
          ['snmp-config'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesCiscoSwitchesIdSnmpConfigMutationKey() {
  return ['data-sources', '/data-sources/cisco-switches/{id}/snmp-config', 'PUT'] as const
}

export function getPutDataSourcesCiscoSwitchesIdSnmpConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesCiscoSwitchesIdSnmpConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['cisco-switches'](toValue(params))
        ['snmp-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesCiscoSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['cisco-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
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
  const mutationDefaults = getPutDataSourcesCiscoSwitchesIdSnmpConfigMutationOptions<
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

export function getDataSourcesDellSwitchesQueryKey() {
  return ['data-sources', '/data-sources/dell-switches'] as const
}

export function getDataSourcesDellSwitchesQueryOptions(
  options?: Parameters<(typeof client)['data-sources']['dell-switches']['get']>[0],
) {
  return {
    queryKey: getDataSourcesDellSwitchesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']['dell-switches'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesDellSwitches<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesDellSwitchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['dell-switches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataSourcesDellSwitchesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']['dell-switches'].get({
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

export function getPostDataSourcesDellSwitchesMutationKey() {
  return ['data-sources', '/data-sources/dell-switches', 'POST'] as const
}

export function getPostDataSourcesDellSwitchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['dell-switches']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['dell-switches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesDellSwitchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['dell-switches'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesDellSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['data-sources']['dell-switches']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['dell-switches']['post']>[1]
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
  const mutationDefaults = getPostDataSourcesDellSwitchesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataSourcesDellSwitchesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>,
) {
  return ['data-sources', '/data-sources/dell-switches/{id}', toValue(params)] as const
}

export function getDataSourcesDellSwitchesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataSourcesDellSwitchesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['dell-switches'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesDellSwitchesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesDellSwitchesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesDellSwitchesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['dell-switches'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesDellSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/dell-switches/{id}', 'PUT'] as const
}

export function getPutDataSourcesDellSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesDellSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['dell-switches'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesDellSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['put']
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
  const mutationDefaults = getPutDataSourcesDellSwitchesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDataSourcesDellSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/dell-switches/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesDellSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesDellSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['dell-switches'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataSourcesDellSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']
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
  const mutationDefaults = getDeleteDataSourcesDellSwitchesIdMutationOptions<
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

export function getPostDataSourcesDellSwitchesIdDisableMutationKey() {
  return ['data-sources', '/data-sources/dell-switches/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesDellSwitchesIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesDellSwitchesIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['dell-switches'](toValue(params))
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesDellSwitchesIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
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
  const mutationDefaults = getPostDataSourcesDellSwitchesIdDisableMutationOptions<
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

export function getPostDataSourcesDellSwitchesIdEnableMutationKey() {
  return ['data-sources', '/data-sources/dell-switches/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesDellSwitchesIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesDellSwitchesIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['dell-switches'](toValue(params))
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesDellSwitchesIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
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
  const mutationDefaults = getPostDataSourcesDellSwitchesIdEnableMutationOptions<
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

export function getDataSourcesDellSwitchesIdSnmpConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>,
) {
  return ['data-sources', '/data-sources/dell-switches/{id}/snmp-config', toValue(params)] as const
}

export function getDataSourcesDellSwitchesIdSnmpConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDataSourcesDellSwitchesIdSnmpConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['dell-switches'](toValue(params))
        ['snmp-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesDellSwitchesIdSnmpConfig<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesDellSwitchesIdSnmpConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesDellSwitchesIdSnmpConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['dell-switches'](toValue(params))
          ['snmp-config'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesDellSwitchesIdSnmpConfigMutationKey() {
  return ['data-sources', '/data-sources/dell-switches/{id}/snmp-config', 'PUT'] as const
}

export function getPutDataSourcesDellSwitchesIdSnmpConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesDellSwitchesIdSnmpConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['dell-switches'](toValue(params))
        ['snmp-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesDellSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['dell-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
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
  const mutationDefaults = getPutDataSourcesDellSwitchesIdSnmpConfigMutationOptions<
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

export function getDataSourcesHpovManagersQueryKey() {
  return ['data-sources', '/data-sources/hpov-managers'] as const
}

export function getDataSourcesHpovManagersQueryOptions(
  options?: Parameters<(typeof client)['data-sources']['hpov-managers']['get']>[0],
) {
  return {
    queryKey: getDataSourcesHpovManagersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']['hpov-managers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesHpovManagers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesHpovManagersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['hpov-managers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataSourcesHpovManagersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']['hpov-managers'].get({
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

export function getPostDataSourcesHpovManagersMutationKey() {
  return ['data-sources', '/data-sources/hpov-managers', 'POST'] as const
}

export function getPostDataSourcesHpovManagersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['hpov-managers']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['hpov-managers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesHpovManagersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['hpov-managers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesHpovManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['data-sources']['hpov-managers']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['hpov-managers']['post']>[1]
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
  const mutationDefaults = getPostDataSourcesHpovManagersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataSourcesHpovManagersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpov-managers']>[0]>,
) {
  return ['data-sources', '/data-sources/hpov-managers/{id}', toValue(params)] as const
}

export function getDataSourcesHpovManagersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpov-managers']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataSourcesHpovManagersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['hpov-managers'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesHpovManagersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpov-managers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesHpovManagersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesHpovManagersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['hpov-managers'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesHpovManagersIdMutationKey() {
  return ['data-sources', '/data-sources/hpov-managers/{id}', 'PUT'] as const
}

export function getPutDataSourcesHpovManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpov-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesHpovManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpov-managers'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesHpovManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpov-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']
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
  const mutationDefaults = getPutDataSourcesHpovManagersIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDataSourcesHpovManagersIdMutationKey() {
  return ['data-sources', '/data-sources/hpov-managers/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesHpovManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpov-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesHpovManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpov-managers'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataSourcesHpovManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpov-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']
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
  const mutationDefaults = getDeleteDataSourcesHpovManagersIdMutationOptions<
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

export function getPostDataSourcesHpovManagersIdDisableMutationKey() {
  return ['data-sources', '/data-sources/hpov-managers/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesHpovManagersIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpov-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesHpovManagersIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpov-managers'](toValue(params))
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesHpovManagersIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpov-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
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
  const mutationDefaults = getPostDataSourcesHpovManagersIdDisableMutationOptions<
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

export function getPostDataSourcesHpovManagersIdEnableMutationKey() {
  return ['data-sources', '/data-sources/hpov-managers/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesHpovManagersIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpov-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesHpovManagersIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpov-managers'](toValue(params))
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesHpovManagersIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpov-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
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
  const mutationDefaults = getPostDataSourcesHpovManagersIdEnableMutationOptions<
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

export function getDataSourcesHpvcManagersQueryKey() {
  return ['data-sources', '/data-sources/hpvc-managers'] as const
}

export function getDataSourcesHpvcManagersQueryOptions(
  options?: Parameters<(typeof client)['data-sources']['hpvc-managers']['get']>[0],
) {
  return {
    queryKey: getDataSourcesHpvcManagersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']['hpvc-managers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesHpvcManagers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesHpvcManagersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['hpvc-managers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataSourcesHpvcManagersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']['hpvc-managers'].get({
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

export function getPostDataSourcesHpvcManagersMutationKey() {
  return ['data-sources', '/data-sources/hpvc-managers', 'POST'] as const
}

export function getPostDataSourcesHpvcManagersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['hpvc-managers']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['hpvc-managers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesHpvcManagersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['hpvc-managers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesHpvcManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['data-sources']['hpvc-managers']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['hpvc-managers']['post']>[1]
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
  const mutationDefaults = getPostDataSourcesHpvcManagersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataSourcesHpvcManagersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpvc-managers']>[0]>,
) {
  return ['data-sources', '/data-sources/hpvc-managers/{id}', toValue(params)] as const
}

export function getDataSourcesHpvcManagersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpvc-managers']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataSourcesHpvcManagersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['hpvc-managers'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesHpvcManagersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpvc-managers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesHpvcManagersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesHpvcManagersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['hpvc-managers'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesHpvcManagersIdMutationKey() {
  return ['data-sources', '/data-sources/hpvc-managers/{id}', 'PUT'] as const
}

export function getPutDataSourcesHpvcManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpvc-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesHpvcManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpvc-managers'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesHpvcManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpvc-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']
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
  const mutationDefaults = getPutDataSourcesHpvcManagersIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDataSourcesHpvcManagersIdMutationKey() {
  return ['data-sources', '/data-sources/hpvc-managers/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesHpvcManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpvc-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesHpvcManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpvc-managers'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataSourcesHpvcManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpvc-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']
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
  const mutationDefaults = getDeleteDataSourcesHpvcManagersIdMutationOptions<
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

export function getPostDataSourcesHpvcManagersIdDisableMutationKey() {
  return ['data-sources', '/data-sources/hpvc-managers/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesHpvcManagersIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpvc-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesHpvcManagersIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpvc-managers'](toValue(params))
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesHpvcManagersIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpvc-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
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
  const mutationDefaults = getPostDataSourcesHpvcManagersIdDisableMutationOptions<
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

export function getPostDataSourcesHpvcManagersIdEnableMutationKey() {
  return ['data-sources', '/data-sources/hpvc-managers/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesHpvcManagersIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpvc-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesHpvcManagersIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpvc-managers'](toValue(params))
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesHpvcManagersIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['hpvc-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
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
  const mutationDefaults = getPostDataSourcesHpvcManagersIdEnableMutationOptions<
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

export function getDataSourcesJuniperSwitchesQueryKey() {
  return ['data-sources', '/data-sources/juniper-switches'] as const
}

export function getDataSourcesJuniperSwitchesQueryOptions(
  options?: Parameters<(typeof client)['data-sources']['juniper-switches']['get']>[0],
) {
  return {
    queryKey: getDataSourcesJuniperSwitchesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']['juniper-switches'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesJuniperSwitches<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesJuniperSwitchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['juniper-switches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataSourcesJuniperSwitchesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']['juniper-switches'].get({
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

export function getPostDataSourcesJuniperSwitchesMutationKey() {
  return ['data-sources', '/data-sources/juniper-switches', 'POST'] as const
}

export function getPostDataSourcesJuniperSwitchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['juniper-switches']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['juniper-switches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesJuniperSwitchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['juniper-switches'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesJuniperSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['data-sources']['juniper-switches']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['juniper-switches']['post']>[1]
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
  const mutationDefaults = getPostDataSourcesJuniperSwitchesMutationOptions<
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

export function getDataSourcesJuniperSwitchesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>,
) {
  return ['data-sources', '/data-sources/juniper-switches/{id}', toValue(params)] as const
}

export function getDataSourcesJuniperSwitchesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataSourcesJuniperSwitchesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['juniper-switches'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesJuniperSwitchesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesJuniperSwitchesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesJuniperSwitchesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['juniper-switches'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesJuniperSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/juniper-switches/{id}', 'PUT'] as const
}

export function getPutDataSourcesJuniperSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesJuniperSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['juniper-switches'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesJuniperSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']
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
  const mutationDefaults = getPutDataSourcesJuniperSwitchesIdMutationOptions<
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

export function getDeleteDataSourcesJuniperSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/juniper-switches/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesJuniperSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesJuniperSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['juniper-switches'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataSourcesJuniperSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']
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
  const mutationDefaults = getDeleteDataSourcesJuniperSwitchesIdMutationOptions<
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

export function getPostDataSourcesJuniperSwitchesIdDisableMutationKey() {
  return ['data-sources', '/data-sources/juniper-switches/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesJuniperSwitchesIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesJuniperSwitchesIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['juniper-switches'](toValue(params))
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesJuniperSwitchesIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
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
  const mutationDefaults = getPostDataSourcesJuniperSwitchesIdDisableMutationOptions<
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

export function getPostDataSourcesJuniperSwitchesIdEnableMutationKey() {
  return ['data-sources', '/data-sources/juniper-switches/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesJuniperSwitchesIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesJuniperSwitchesIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['juniper-switches'](toValue(params))
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesJuniperSwitchesIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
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
  const mutationDefaults = getPostDataSourcesJuniperSwitchesIdEnableMutationOptions<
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

export function getDataSourcesJuniperSwitchesIdSnmpConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>,
) {
  return [
    'data-sources',
    '/data-sources/juniper-switches/{id}/snmp-config',
    toValue(params),
  ] as const
}

export function getDataSourcesJuniperSwitchesIdSnmpConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDataSourcesJuniperSwitchesIdSnmpConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['juniper-switches'](toValue(params))
        ['snmp-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesJuniperSwitchesIdSnmpConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['data-sources']['juniper-switches']
                >['snmp-config']['get']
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
                  (typeof client)['data-sources']['juniper-switches']
                >['snmp-config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesJuniperSwitchesIdSnmpConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesJuniperSwitchesIdSnmpConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['juniper-switches'](toValue(params))
          ['snmp-config'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesJuniperSwitchesIdSnmpConfigMutationKey() {
  return ['data-sources', '/data-sources/juniper-switches/{id}/snmp-config', 'PUT'] as const
}

export function getPutDataSourcesJuniperSwitchesIdSnmpConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesJuniperSwitchesIdSnmpConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['juniper-switches'](toValue(params))
        ['snmp-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesJuniperSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['juniper-switches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['data-sources']['juniper-switches']
                >['snmp-config']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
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
  const mutationDefaults = getPutDataSourcesJuniperSwitchesIdSnmpConfigMutationOptions<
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

export function getDataSourcesNsxvManagersQueryKey() {
  return ['data-sources', '/data-sources/nsxv-managers'] as const
}

export function getDataSourcesNsxvManagersQueryOptions(
  options?: Parameters<(typeof client)['data-sources']['nsxv-managers']['get']>[0],
) {
  return {
    queryKey: getDataSourcesNsxvManagersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']['nsxv-managers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesNsxvManagers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesNsxvManagersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['nsxv-managers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataSourcesNsxvManagersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']['nsxv-managers'].get({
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

export function getPostDataSourcesNsxvManagersMutationKey() {
  return ['data-sources', '/data-sources/nsxv-managers', 'POST'] as const
}

export function getPostDataSourcesNsxvManagersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['nsxv-managers']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['nsxv-managers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesNsxvManagersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['nsxv-managers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesNsxvManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['data-sources']['nsxv-managers']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['nsxv-managers']['post']>[1]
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
  const mutationDefaults = getPostDataSourcesNsxvManagersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataSourcesNsxvManagersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>,
) {
  return ['data-sources', '/data-sources/nsxv-managers/{id}', toValue(params)] as const
}

export function getDataSourcesNsxvManagersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataSourcesNsxvManagersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['nsxv-managers'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesNsxvManagersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesNsxvManagersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesNsxvManagersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['nsxv-managers'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesNsxvManagersIdMutationKey() {
  return ['data-sources', '/data-sources/nsxv-managers/{id}', 'PUT'] as const
}

export function getPutDataSourcesNsxvManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesNsxvManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['nsxv-managers'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesNsxvManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']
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
  const mutationDefaults = getPutDataSourcesNsxvManagersIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDataSourcesNsxvManagersIdMutationKey() {
  return ['data-sources', '/data-sources/nsxv-managers/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesNsxvManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesNsxvManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['nsxv-managers'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataSourcesNsxvManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']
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
  const mutationDefaults = getDeleteDataSourcesNsxvManagersIdMutationOptions<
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

export function getDataSourcesNsxvManagersIdControllerClusterQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>,
) {
  return [
    'data-sources',
    '/data-sources/nsxv-managers/{id}/controller-cluster',
    toValue(params),
  ] as const
}

export function getDataSourcesNsxvManagersIdControllerClusterQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDataSourcesNsxvManagersIdControllerClusterQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['nsxv-managers'](toValue(params))
        ['controller-cluster'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesNsxvManagersIdControllerCluster<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['data-sources']['nsxv-managers']
                >['controller-cluster']['get']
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
                  (typeof client)['data-sources']['nsxv-managers']
                >['controller-cluster']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesNsxvManagersIdControllerClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesNsxvManagersIdControllerClusterQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['nsxv-managers'](toValue(params))
          ['controller-cluster'].get({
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

export function getPutDataSourcesNsxvManagersIdControllerClusterMutationKey() {
  return ['data-sources', '/data-sources/nsxv-managers/{id}/controller-cluster', 'PUT'] as const
}

export function getPutDataSourcesNsxvManagersIdControllerClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesNsxvManagersIdControllerClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['nsxv-managers'](toValue(params))
        ['controller-cluster'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesNsxvManagersIdControllerCluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['data-sources']['nsxv-managers']
                >['controller-cluster']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client)['data-sources']['nsxv-managers']
              >['controller-cluster']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['data-sources']['nsxv-managers']
              >['controller-cluster']['put']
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
  const mutationDefaults = getPutDataSourcesNsxvManagersIdControllerClusterMutationOptions<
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

export function getPostDataSourcesNsxvManagersIdDisableMutationKey() {
  return ['data-sources', '/data-sources/nsxv-managers/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesNsxvManagersIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesNsxvManagersIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['nsxv-managers'](toValue(params))
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesNsxvManagersIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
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
  const mutationDefaults = getPostDataSourcesNsxvManagersIdDisableMutationOptions<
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

export function getPostDataSourcesNsxvManagersIdEnableMutationKey() {
  return ['data-sources', '/data-sources/nsxv-managers/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesNsxvManagersIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesNsxvManagersIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['nsxv-managers'](toValue(params))
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesNsxvManagersIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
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
  const mutationDefaults = getPostDataSourcesNsxvManagersIdEnableMutationOptions<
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

export function getDataSourcesPanoramaFirewallsQueryKey() {
  return ['data-sources', '/data-sources/panorama-firewalls'] as const
}

export function getDataSourcesPanoramaFirewallsQueryOptions(
  options?: Parameters<(typeof client)['data-sources']['panorama-firewalls']['get']>[0],
) {
  return {
    queryKey: getDataSourcesPanoramaFirewallsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']['panorama-firewalls'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesPanoramaFirewalls<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesPanoramaFirewallsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['panorama-firewalls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataSourcesPanoramaFirewallsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']['panorama-firewalls'].get({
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

export function getPostDataSourcesPanoramaFirewallsMutationKey() {
  return ['data-sources', '/data-sources/panorama-firewalls', 'POST'] as const
}

export function getPostDataSourcesPanoramaFirewallsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['panorama-firewalls']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['panorama-firewalls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesPanoramaFirewallsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['panorama-firewalls'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesPanoramaFirewalls<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['data-sources']['panorama-firewalls']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['panorama-firewalls']['post']>[1]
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
  const mutationDefaults = getPostDataSourcesPanoramaFirewallsMutationOptions<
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

export function getDataSourcesPanoramaFirewallsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0]>,
) {
  return ['data-sources', '/data-sources/panorama-firewalls/{id}', toValue(params)] as const
}

export function getDataSourcesPanoramaFirewallsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataSourcesPanoramaFirewallsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['panorama-firewalls'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesPanoramaFirewallsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesPanoramaFirewallsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesPanoramaFirewallsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['panorama-firewalls'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesPanoramaFirewallsIdMutationKey() {
  return ['data-sources', '/data-sources/panorama-firewalls/{id}', 'PUT'] as const
}

export function getPutDataSourcesPanoramaFirewallsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesPanoramaFirewallsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['panorama-firewalls'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesPanoramaFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']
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
  const mutationDefaults = getPutDataSourcesPanoramaFirewallsIdMutationOptions<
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

export function getDeleteDataSourcesPanoramaFirewallsIdMutationKey() {
  return ['data-sources', '/data-sources/panorama-firewalls/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesPanoramaFirewallsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesPanoramaFirewallsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['panorama-firewalls'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataSourcesPanoramaFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']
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
  const mutationDefaults = getDeleteDataSourcesPanoramaFirewallsIdMutationOptions<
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

export function getPostDataSourcesPanoramaFirewallsIdDisableMutationKey() {
  return ['data-sources', '/data-sources/panorama-firewalls/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesPanoramaFirewallsIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesPanoramaFirewallsIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['panorama-firewalls'](toValue(params))
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesPanoramaFirewallsIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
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
  const mutationDefaults = getPostDataSourcesPanoramaFirewallsIdDisableMutationOptions<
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

export function getPostDataSourcesPanoramaFirewallsIdEnableMutationKey() {
  return ['data-sources', '/data-sources/panorama-firewalls/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesPanoramaFirewallsIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesPanoramaFirewallsIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['panorama-firewalls'](toValue(params))
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesPanoramaFirewallsIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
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
  const mutationDefaults = getPostDataSourcesPanoramaFirewallsIdEnableMutationOptions<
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

export function getDataSourcesUcsManagersQueryKey() {
  return ['data-sources', '/data-sources/ucs-managers'] as const
}

export function getDataSourcesUcsManagersQueryOptions(
  options?: Parameters<(typeof client)['data-sources']['ucs-managers']['get']>[0],
) {
  return {
    queryKey: getDataSourcesUcsManagersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']['ucs-managers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesUcsManagers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesUcsManagersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['ucs-managers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataSourcesUcsManagersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']['ucs-managers'].get({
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

export function getPostDataSourcesUcsManagersMutationKey() {
  return ['data-sources', '/data-sources/ucs-managers', 'POST'] as const
}

export function getPostDataSourcesUcsManagersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['ucs-managers']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['ucs-managers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesUcsManagersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['ucs-managers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesUcsManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['data-sources']['ucs-managers']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['ucs-managers']['post']>[1]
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
  const mutationDefaults = getPostDataSourcesUcsManagersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataSourcesUcsManagersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>,
) {
  return ['data-sources', '/data-sources/ucs-managers/{id}', toValue(params)] as const
}

export function getDataSourcesUcsManagersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataSourcesUcsManagersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['ucs-managers'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesUcsManagersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesUcsManagersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesUcsManagersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['ucs-managers'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesUcsManagersIdMutationKey() {
  return ['data-sources', '/data-sources/ucs-managers/{id}', 'PUT'] as const
}

export function getPutDataSourcesUcsManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesUcsManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['ucs-managers'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesUcsManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']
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
  const mutationDefaults = getPutDataSourcesUcsManagersIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDataSourcesUcsManagersIdMutationKey() {
  return ['data-sources', '/data-sources/ucs-managers/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesUcsManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesUcsManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['ucs-managers'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataSourcesUcsManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']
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
  const mutationDefaults = getDeleteDataSourcesUcsManagersIdMutationOptions<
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

export function getPostDataSourcesUcsManagersIdDisableMutationKey() {
  return ['data-sources', '/data-sources/ucs-managers/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesUcsManagersIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesUcsManagersIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['ucs-managers'](toValue(params))
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesUcsManagersIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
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
  const mutationDefaults = getPostDataSourcesUcsManagersIdDisableMutationOptions<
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

export function getPostDataSourcesUcsManagersIdEnableMutationKey() {
  return ['data-sources', '/data-sources/ucs-managers/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesUcsManagersIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesUcsManagersIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['ucs-managers'](toValue(params))
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesUcsManagersIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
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
  const mutationDefaults = getPostDataSourcesUcsManagersIdEnableMutationOptions<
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

export function getDataSourcesUcsManagersIdSnmpConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>,
) {
  return ['data-sources', '/data-sources/ucs-managers/{id}/snmp-config', toValue(params)] as const
}

export function getDataSourcesUcsManagersIdSnmpConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDataSourcesUcsManagersIdSnmpConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        ['ucs-managers'](toValue(params))
        ['snmp-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesUcsManagersIdSnmpConfig<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesUcsManagersIdSnmpConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesUcsManagersIdSnmpConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          ['ucs-managers'](toValue(params))
          ['snmp-config'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesUcsManagersIdSnmpConfigMutationKey() {
  return ['data-sources', '/data-sources/ucs-managers/{id}/snmp-config', 'PUT'] as const
}

export function getPutDataSourcesUcsManagersIdSnmpConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesUcsManagersIdSnmpConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['ucs-managers'](toValue(params))
        ['snmp-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesUcsManagersIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['ucs-managers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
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
  const mutationDefaults = getPutDataSourcesUcsManagersIdSnmpConfigMutationOptions<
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

export function getDataSourcesVcentersQueryKey() {
  return ['data-sources', '/data-sources/vcenters'] as const
}

export function getDataSourcesVcentersQueryOptions(
  options?: Parameters<(typeof client)['data-sources']['vcenters']['get']>[0],
) {
  return {
    queryKey: getDataSourcesVcentersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources'].vcenters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesVcenters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesVcentersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['vcenters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataSourcesVcentersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources'].vcenters.get({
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

export function getPostDataSourcesVcentersMutationKey() {
  return ['data-sources', '/data-sources/vcenters', 'POST'] as const
}

export function getPostDataSourcesVcentersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['vcenters']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['vcenters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesVcentersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources'].vcenters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesVcenters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['data-sources']['vcenters']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['vcenters']['post']>[1]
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
  const mutationDefaults = getPostDataSourcesVcentersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataSourcesVcentersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['vcenters']>[0]>,
) {
  return ['data-sources', '/data-sources/vcenters/{id}', toValue(params)] as const
}

export function getDataSourcesVcentersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['vcenters']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataSourcesVcentersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['data-sources']
        .vcenters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourcesVcentersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['vcenters']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourcesVcentersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataSourcesVcentersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['data-sources']
          .vcenters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDataSourcesVcentersIdMutationKey() {
  return ['data-sources', '/data-sources/vcenters/{id}', 'PUT'] as const
}

export function getPutDataSourcesVcentersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['vcenters']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesVcentersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        .vcenters(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataSourcesVcentersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['vcenters']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>[1]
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
  const mutationDefaults = getPutDataSourcesVcentersIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDataSourcesVcentersIdMutationKey() {
  return ['data-sources', '/data-sources/vcenters/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesVcentersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['vcenters']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesVcentersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        .vcenters(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataSourcesVcentersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['vcenters']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['vcenters']>['delete']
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
  const mutationDefaults = getDeleteDataSourcesVcentersIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostDataSourcesVcentersIdDisableMutationKey() {
  return ['data-sources', '/data-sources/vcenters/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesVcentersIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['vcenters']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesVcentersIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        .vcenters(toValue(params))
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesVcentersIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['vcenters']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']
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
  const mutationDefaults = getPostDataSourcesVcentersIdDisableMutationOptions<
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

export function getPostDataSourcesVcentersIdEnableMutationKey() {
  return ['data-sources', '/data-sources/vcenters/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesVcentersIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['vcenters']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesVcentersIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        .vcenters(toValue(params))
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataSourcesVcentersIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['data-sources']['vcenters']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']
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
  const mutationDefaults = getPostDataSourcesVcentersIdEnableMutationOptions<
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

export function getEntitiesClustersQueryKey(
  options?: Parameters<typeof client.entities.clusters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/clusters', keyArgs] as const
}

export function getEntitiesClustersQueryOptions(
  options?: Parameters<typeof client.entities.clusters.get>[0],
) {
  return {
    queryKey: getEntitiesClustersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities.clusters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesClusters<
  TData = Extract<
    Awaited<ReturnType<typeof client.entities.clusters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.clusters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.entities.clusters.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.entities.clusters.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesClustersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.clusters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesClustersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities.clusters.get({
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

export function getEntitiesClustersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.clusters>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/clusters/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesClustersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.clusters>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesClustersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities
        .clusters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesClustersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesClustersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.clusters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesClustersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities
          .clusters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntitiesDatastoresQueryKey(
  options?: Parameters<typeof client.entities.datastores.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/datastores', keyArgs] as const
}

export function getEntitiesDatastoresQueryOptions(
  options?: Parameters<typeof client.entities.datastores.get>[0],
) {
  return {
    queryKey: getEntitiesDatastoresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities.datastores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesDatastores<
  TData = Extract<
    Awaited<ReturnType<typeof client.entities.datastores.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.datastores.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.entities.datastores.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.entities.datastores.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesDatastoresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.datastores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesDatastoresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities.datastores.get({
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

export function getEntitiesDatastoresIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.datastores>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.datastores>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/datastores/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesDatastoresIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.datastores>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.datastores>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesDatastoresIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities
        .datastores(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesDatastoresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.datastores>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesDatastoresIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.datastores>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesDatastoresIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities
          .datastores(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntitiesDistributedVirtualPortgroupsQueryKey(
  options?: Parameters<(typeof client.entities)['distributed-virtual-portgroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/distributed-virtual-portgroups', keyArgs] as const
}

export function getEntitiesDistributedVirtualPortgroupsQueryOptions(
  options?: Parameters<(typeof client.entities)['distributed-virtual-portgroups']['get']>[0],
) {
  return {
    queryKey: getEntitiesDistributedVirtualPortgroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['distributed-virtual-portgroups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesDistributedVirtualPortgroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesDistributedVirtualPortgroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['distributed-virtual-portgroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesDistributedVirtualPortgroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['distributed-virtual-portgroups'].get({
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

export function getEntitiesDistributedVirtualPortgroupsIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.entities)['distributed-virtual-portgroups']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'entities',
    '/entities/distributed-virtual-portgroups/{id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getEntitiesDistributedVirtualPortgroupsIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.entities)['distributed-virtual-portgroups']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEntitiesDistributedVirtualPortgroupsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['distributed-virtual-portgroups'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesDistributedVirtualPortgroupsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.entities)['distributed-virtual-portgroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesDistributedVirtualPortgroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEntitiesDistributedVirtualPortgroupsIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['distributed-virtual-portgroups'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntitiesDistributedVirtualSwitchesQueryKey(
  options?: Parameters<(typeof client.entities)['distributed-virtual-switches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/distributed-virtual-switches', keyArgs] as const
}

export function getEntitiesDistributedVirtualSwitchesQueryOptions(
  options?: Parameters<(typeof client.entities)['distributed-virtual-switches']['get']>[0],
) {
  return {
    queryKey: getEntitiesDistributedVirtualSwitchesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['distributed-virtual-switches'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesDistributedVirtualSwitches<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesDistributedVirtualSwitchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['distributed-virtual-switches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesDistributedVirtualSwitchesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['distributed-virtual-switches'].get({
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

export function getEntitiesDistributedVirtualSwitchesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['distributed-virtual-switches']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'entities',
    '/entities/distributed-virtual-switches/{id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getEntitiesDistributedVirtualSwitchesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['distributed-virtual-switches']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEntitiesDistributedVirtualSwitchesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['distributed-virtual-switches'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesDistributedVirtualSwitchesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['distributed-virtual-switches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesDistributedVirtualSwitchesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEntitiesDistributedVirtualSwitchesIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['distributed-virtual-switches'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntitiesFirewallRulesQueryKey(
  options?: Parameters<(typeof client.entities)['firewall-rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/firewall-rules', keyArgs] as const
}

export function getEntitiesFirewallRulesQueryOptions(
  options?: Parameters<(typeof client.entities)['firewall-rules']['get']>[0],
) {
  return {
    queryKey: getEntitiesFirewallRulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['firewall-rules'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesFirewallRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesFirewallRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['firewall-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesFirewallRulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['firewall-rules'].get({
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

export function getEntitiesFirewallRulesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['firewall-rules']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['firewall-rules']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/firewall-rules/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesFirewallRulesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['firewall-rules']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['firewall-rules']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesFirewallRulesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['firewall-rules'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesFirewallRulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['firewall-rules']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesFirewallRulesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['firewall-rules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesFirewallRulesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['firewall-rules'](toValue(params)).get({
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

export function getEntitiesFirewallsQueryKey(
  options?: Parameters<typeof client.entities.firewalls.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/firewalls', keyArgs] as const
}

export function getEntitiesFirewallsQueryOptions(
  options?: Parameters<typeof client.entities.firewalls.get>[0],
) {
  return {
    queryKey: getEntitiesFirewallsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities.firewalls.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesFirewalls<
  TData = Extract<
    Awaited<ReturnType<typeof client.entities.firewalls.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.firewalls.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.entities.firewalls.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.entities.firewalls.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesFirewallsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.firewalls.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesFirewallsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities.firewalls.get({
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

export function getEntitiesFirewallsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.firewalls>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.firewalls>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/firewalls/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesFirewallsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.firewalls>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.firewalls>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesFirewallsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities
        .firewalls(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesFirewallsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.firewalls>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesFirewallsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.firewalls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesFirewallsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities
          .firewalls(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntitiesFlowsQueryKey(
  options?: Parameters<typeof client.entities.flows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/flows', keyArgs] as const
}

export function getEntitiesFlowsQueryOptions(
  options?: Parameters<typeof client.entities.flows.get>[0],
) {
  return {
    queryKey: getEntitiesFlowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities.flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesFlows<
  TData = Extract<Awaited<ReturnType<typeof client.entities.flows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.flows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.entities.flows.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.entities.flows.get>>, { error: null }>['data'],
          ReturnType<typeof getEntitiesFlowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesFlowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities.flows.get({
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

export function getEntitiesFlowsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.flows>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.flows>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/flows/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesFlowsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.flows>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.flows>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesFlowsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities
        .flows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesFlowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.flows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesFlowsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesFlowsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities
          .flows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntitiesFoldersQueryKey(
  options?: Parameters<typeof client.entities.folders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/folders', keyArgs] as const
}

export function getEntitiesFoldersQueryOptions(
  options?: Parameters<typeof client.entities.folders.get>[0],
) {
  return {
    queryKey: getEntitiesFoldersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities.folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesFolders<
  TData = Extract<Awaited<ReturnType<typeof client.entities.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.entities.folders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.entities.folders.get>>, { error: null }>['data'],
          ReturnType<typeof getEntitiesFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesFoldersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities.folders.get({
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

export function getEntitiesFoldersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.folders>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.folders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/folders/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesFoldersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.folders>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.folders>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesFoldersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities
        .folders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesFoldersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.folders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesFoldersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesFoldersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities
          .folders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntitiesHostsQueryKey(
  options?: Parameters<typeof client.entities.hosts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/hosts', keyArgs] as const
}

export function getEntitiesHostsQueryOptions(
  options?: Parameters<typeof client.entities.hosts.get>[0],
) {
  return {
    queryKey: getEntitiesHostsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities.hosts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesHosts<
  TData = Extract<Awaited<ReturnType<typeof client.entities.hosts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.hosts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.entities.hosts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.entities.hosts.get>>, { error: null }>['data'],
          ReturnType<typeof getEntitiesHostsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.hosts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesHostsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities.hosts.get({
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

export function getEntitiesHostsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.hosts>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.hosts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/hosts/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesHostsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.hosts>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.hosts>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesHostsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities
        .hosts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesHostsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.hosts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesHostsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.hosts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesHostsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities
          .hosts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntitiesIpSetsQueryKey(
  options?: Parameters<(typeof client.entities)['ip-sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/ip-sets', keyArgs] as const
}

export function getEntitiesIpSetsQueryOptions(
  options?: Parameters<(typeof client.entities)['ip-sets']['get']>[0],
) {
  return {
    queryKey: getEntitiesIpSetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['ip-sets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesIpSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesIpSetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['ip-sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesIpSetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['ip-sets'].get({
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

export function getEntitiesIpSetsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['ip-sets']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['ip-sets']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/ip-sets/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesIpSetsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['ip-sets']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['ip-sets']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesIpSetsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['ip-sets'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesIpSetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['ip-sets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesIpSetsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['ip-sets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesIpSetsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['ip-sets'](toValue(params)).get({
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

export function getEntitiesLayer2NetworksQueryKey(
  options?: Parameters<(typeof client.entities)['layer2-networks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/layer2-networks', keyArgs] as const
}

export function getEntitiesLayer2NetworksQueryOptions(
  options?: Parameters<(typeof client.entities)['layer2-networks']['get']>[0],
) {
  return {
    queryKey: getEntitiesLayer2NetworksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['layer2-networks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesLayer2Networks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesLayer2NetworksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['layer2-networks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesLayer2NetworksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['layer2-networks'].get({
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

export function getEntitiesLayer2NetworksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['layer2-networks']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['layer2-networks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/layer2-networks/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesLayer2NetworksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['layer2-networks']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['layer2-networks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesLayer2NetworksIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['layer2-networks'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesLayer2NetworksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['layer2-networks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesLayer2NetworksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['layer2-networks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesLayer2NetworksIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['layer2-networks'](toValue(params)).get({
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

export function getPostEntitiesNamesMutationKey() {
  return ['entities', '/entities/names', 'POST'] as const
}

export function getPostEntitiesNamesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.names.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.entities.names.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.entities.names.post>[0]
      options?: Parameters<typeof client.entities.names.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEntitiesNamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.entities.names.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEntitiesNames<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.names.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.entities.names.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.entities.names.post>[0]
            options?: Parameters<typeof client.entities.names.post>[1]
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
  const mutationDefaults = getPostEntitiesNamesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEntitiesNamesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.names>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.names>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/names/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesNamesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.names>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.names>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesNamesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities
        .names(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesNamesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.names>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesNamesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.names>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesNamesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities
          .names(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntitiesNsxManagersQueryKey(
  options?: Parameters<(typeof client.entities)['nsx-managers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/nsx-managers', keyArgs] as const
}

export function getEntitiesNsxManagersQueryOptions(
  options?: Parameters<(typeof client.entities)['nsx-managers']['get']>[0],
) {
  return {
    queryKey: getEntitiesNsxManagersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['nsx-managers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesNsxManagers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesNsxManagersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['nsx-managers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesNsxManagersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['nsx-managers'].get({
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

export function getEntitiesNsxManagersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['nsx-managers']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['nsx-managers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/nsx-managers/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesNsxManagersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['nsx-managers']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['nsx-managers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesNsxManagersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['nsx-managers'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesNsxManagersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['nsx-managers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesNsxManagersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['nsx-managers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesNsxManagersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['nsx-managers'](toValue(params)).get({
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

export function getEntitiesProblemsQueryKey(
  options?: Parameters<typeof client.entities.problems.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/problems', keyArgs] as const
}

export function getEntitiesProblemsQueryOptions(
  options?: Parameters<typeof client.entities.problems.get>[0],
) {
  return {
    queryKey: getEntitiesProblemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities.problems.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesProblems<
  TData = Extract<
    Awaited<ReturnType<typeof client.entities.problems.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.problems.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.entities.problems.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.entities.problems.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesProblemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.problems.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesProblemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities.problems.get({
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

export function getEntitiesProblemsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.problems>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.problems>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/problems/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesProblemsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.problems>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.problems>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesProblemsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities
        .problems(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesProblemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.problems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesProblemsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.problems>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesProblemsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities
          .problems(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntitiesSecurityGroupsQueryKey(
  options?: Parameters<(typeof client.entities)['security-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/security-groups', keyArgs] as const
}

export function getEntitiesSecurityGroupsQueryOptions(
  options?: Parameters<(typeof client.entities)['security-groups']['get']>[0],
) {
  return {
    queryKey: getEntitiesSecurityGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['security-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesSecurityGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesSecurityGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['security-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesSecurityGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['security-groups'].get({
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

export function getEntitiesSecurityGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['security-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['security-groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/security-groups/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesSecurityGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['security-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['security-groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesSecurityGroupsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['security-groups'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesSecurityGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['security-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesSecurityGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['security-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesSecurityGroupsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['security-groups'](toValue(params)).get({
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

export function getEntitiesSecurityTagsQueryKey(
  options?: Parameters<(typeof client.entities)['security-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/security-tags', keyArgs] as const
}

export function getEntitiesSecurityTagsQueryOptions(
  options?: Parameters<(typeof client.entities)['security-tags']['get']>[0],
) {
  return {
    queryKey: getEntitiesSecurityTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['security-tags'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesSecurityTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesSecurityTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['security-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesSecurityTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['security-tags'].get({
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

export function getEntitiesSecurityTagsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['security-tags']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['security-tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/security-tags/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesSecurityTagsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['security-tags']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['security-tags']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesSecurityTagsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['security-tags'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesSecurityTagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['security-tags']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesSecurityTagsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['security-tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesSecurityTagsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['security-tags'](toValue(params)).get({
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

export function getEntitiesServiceGroupsQueryKey(
  options?: Parameters<(typeof client.entities)['service-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/service-groups', keyArgs] as const
}

export function getEntitiesServiceGroupsQueryOptions(
  options?: Parameters<(typeof client.entities)['service-groups']['get']>[0],
) {
  return {
    queryKey: getEntitiesServiceGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['service-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesServiceGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesServiceGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['service-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesServiceGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['service-groups'].get({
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

export function getEntitiesServiceGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['service-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['service-groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/service-groups/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesServiceGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['service-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['service-groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesServiceGroupsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['service-groups'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesServiceGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['service-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesServiceGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['service-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesServiceGroupsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['service-groups'](toValue(params)).get({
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

export function getEntitiesServicesQueryKey(
  options?: Parameters<typeof client.entities.services.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/services', keyArgs] as const
}

export function getEntitiesServicesQueryOptions(
  options?: Parameters<typeof client.entities.services.get>[0],
) {
  return {
    queryKey: getEntitiesServicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesServices<
  TData = Extract<
    Awaited<ReturnType<typeof client.entities.services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.entities.services.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.entities.services.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesServicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities.services.get({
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

export function getEntitiesServicesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.services>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.services>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/services/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesServicesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.services>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.services>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesServicesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities
        .services(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesServicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesServicesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesServicesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities
          .services(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntitiesVcDatacentersQueryKey(
  options?: Parameters<(typeof client.entities)['vc-datacenters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vc-datacenters', keyArgs] as const
}

export function getEntitiesVcDatacentersQueryOptions(
  options?: Parameters<(typeof client.entities)['vc-datacenters']['get']>[0],
) {
  return {
    queryKey: getEntitiesVcDatacentersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['vc-datacenters'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesVcDatacenters<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesVcDatacentersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['vc-datacenters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesVcDatacentersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['vc-datacenters'].get({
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

export function getEntitiesVcDatacentersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['vc-datacenters']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vc-datacenters/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesVcDatacentersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['vc-datacenters']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesVcDatacentersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['vc-datacenters'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesVcDatacentersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['vc-datacenters']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesVcDatacentersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesVcDatacentersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['vc-datacenters'](toValue(params)).get({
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

export function getEntitiesVcenterManagersQueryKey(
  options?: Parameters<(typeof client.entities)['vcenter-managers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vcenter-managers', keyArgs] as const
}

export function getEntitiesVcenterManagersQueryOptions(
  options?: Parameters<(typeof client.entities)['vcenter-managers']['get']>[0],
) {
  return {
    queryKey: getEntitiesVcenterManagersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['vcenter-managers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesVcenterManagers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesVcenterManagersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['vcenter-managers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesVcenterManagersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['vcenter-managers'].get({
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

export function getEntitiesVcenterManagersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['vcenter-managers']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vcenter-managers/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesVcenterManagersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['vcenter-managers']>[0]>,
  options?: Parameters<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesVcenterManagersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities['vcenter-managers'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesVcenterManagersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.entities)['vcenter-managers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesVcenterManagersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesVcenterManagersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities['vcenter-managers'](toValue(params)).get({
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

export function getEntitiesVmknicsQueryKey(
  options?: Parameters<typeof client.entities.vmknics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vmknics', keyArgs] as const
}

export function getEntitiesVmknicsQueryOptions(
  options?: Parameters<typeof client.entities.vmknics.get>[0],
) {
  return {
    queryKey: getEntitiesVmknicsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities.vmknics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesVmknics<
  TData = Extract<Awaited<ReturnType<typeof client.entities.vmknics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.vmknics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.entities.vmknics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.entities.vmknics.get>>, { error: null }>['data'],
          ReturnType<typeof getEntitiesVmknicsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.vmknics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesVmknicsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities.vmknics.get({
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

export function getEntitiesVmknicsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.vmknics>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.vmknics>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vmknics/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesVmknicsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.vmknics>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.vmknics>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesVmknicsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities
        .vmknics(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesVmknicsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.vmknics>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesVmknicsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.vmknics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesVmknicsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities
          .vmknics(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntitiesVmsQueryKey(options?: Parameters<typeof client.entities.vms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vms', keyArgs] as const
}

export function getEntitiesVmsQueryOptions(
  options?: Parameters<typeof client.entities.vms.get>[0],
) {
  return {
    queryKey: getEntitiesVmsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities.vms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesVms<
  TData = Extract<Awaited<ReturnType<typeof client.entities.vms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.vms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.entities.vms.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.entities.vms.get>>, { error: null }>['data'],
          ReturnType<typeof getEntitiesVmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.vms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesVmsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities.vms.get({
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

export function getEntitiesVmsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.vms>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.vms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vms/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesVmsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.vms>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.vms>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesVmsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities
        .vms(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesVmsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.vms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesVmsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.vms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesVmsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities
          .vms(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntitiesVnicsQueryKey(
  options?: Parameters<typeof client.entities.vnics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vnics', keyArgs] as const
}

export function getEntitiesVnicsQueryOptions(
  options?: Parameters<typeof client.entities.vnics.get>[0],
) {
  return {
    queryKey: getEntitiesVnicsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities.vnics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesVnics<
  TData = Extract<Awaited<ReturnType<typeof client.entities.vnics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.vnics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.entities.vnics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.entities.vnics.get>>, { error: null }>['data'],
          ReturnType<typeof getEntitiesVnicsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.vnics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitiesVnicsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities.vnics.get({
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

export function getEntitiesVnicsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.vnics>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.vnics>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vnics/{id}', toValue(params), keyArgs] as const
}

export function getEntitiesVnicsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.vnics>[0]>,
  options?: Parameters<ReturnType<typeof client.entities.vnics>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntitiesVnicsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entities
        .vnics(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntitiesVnicsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entities.vnics>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitiesVnicsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.vnics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntitiesVnicsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entities
          .vnics(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGroupsApplicationsQueryKey(
  options?: Parameters<typeof client.groups.applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/applications', keyArgs] as const
}

export function getGroupsApplicationsQueryOptions(
  options?: Parameters<typeof client.groups.applications.get>[0],
) {
  return {
    queryKey: getGroupsApplicationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups.applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.applications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.groups.applications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.groups.applications.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.applications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGroupsApplicationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups.applications.get({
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

export function getPostGroupsApplicationsMutationKey() {
  return ['groups', '/groups/applications', 'POST'] as const
}

export function getPostGroupsApplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.applications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.applications.post>[0]
      options?: Parameters<typeof client.groups.applications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.groups.applications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.groups.applications.post>[0]
            options?: Parameters<typeof client.groups.applications.post>[1]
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
  const mutationDefaults = getPostGroupsApplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsApplicationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.applications>[0]>,
) {
  return ['groups', '/groups/applications/{id}', toValue(params)] as const
}

export function getGroupsApplicationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.groups.applications>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsApplicationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups
        .applications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsApplicationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsApplicationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups.applications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsApplicationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups
          .applications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteGroupsApplicationsIdMutationKey() {
  return ['groups', '/groups/applications/{id}', 'DELETE'] as const
}

export function getDeleteGroupsApplicationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.applications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups.applications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups.applications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsApplicationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups
        .applications(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.applications>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.groups.applications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups.applications>['delete']>[1]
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
  const mutationDefaults = getDeleteGroupsApplicationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getGroupsApplicationsIdTiersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.applications>[0]>,
) {
  return ['groups', '/groups/applications/{id}/tiers', toValue(params)] as const
}

export function getGroupsApplicationsIdTiersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.groups.applications>['tiers']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsApplicationsIdTiersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups
        .applications(toValue(params))
        .tiers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsApplicationsIdTiers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsApplicationsIdTiersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups.applications>['tiers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsApplicationsIdTiersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups
          .applications(toValue(params))
          .tiers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGroupsApplicationsIdTiersMutationKey() {
  return ['groups', '/groups/applications/{id}/tiers', 'POST'] as const
}

export function getPostGroupsApplicationsIdTiersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups.applications>['tiers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups.applications>['tiers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsApplicationsIdTiersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups
        .applications(toValue(params))
        .tiers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsApplicationsIdTiers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups.applications>['tiers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.groups.applications>['tiers']['post']>[1]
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
  const mutationDefaults = getPostGroupsApplicationsIdTiersMutationOptions<TError, TOnMutateResult>(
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

export function getGroupsApplicationsIdTiersTierIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.groups.applications>['tiers']>[0]>,
) {
  return [
    'groups',
    '/groups/applications/{id}/tiers/{tier-id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGroupsApplicationsIdTiersTierIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.groups.applications>['tiers']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getGroupsApplicationsIdTiersTierIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups
        .applications(toValue(params))
        .tiers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsApplicationsIdTiersTierId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.groups.applications>['tiers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsApplicationsIdTiersTierIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsApplicationsIdTiersTierIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups
          .applications(toValue(params))
          .tiers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteGroupsApplicationsIdTiersTierIdMutationKey() {
  return ['groups', '/groups/applications/{id}/tiers/{tier-id}', 'DELETE'] as const
}

export function getDeleteGroupsApplicationsIdTiersTierIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.groups.applications>['tiers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsApplicationsIdTiersTierIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups
        .applications(toValue(params))
        .tiers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsApplicationsIdTiersTierId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.groups.applications>['tiers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']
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
  const mutationDefaults = getDeleteGroupsApplicationsIdTiersTierIdMutationOptions<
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

export function getGroupsTiersTierIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.tiers>[0]>,
) {
  return ['groups', '/groups/tiers/{tier-id}', toValue(params)] as const
}

export function getGroupsTiersTierIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.tiers>[0]>,
  options: Parameters<ReturnType<typeof client.groups.tiers>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsTiersTierIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups
        .tiers(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsTiersTierId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.tiers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsTiersTierIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups.tiers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsTiersTierIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups
          .tiers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInfoVersionQueryKey() {
  return ['info', '/info/version'] as const
}

export function getInfoVersionQueryOptions(
  options?: Parameters<typeof client.info.version.get>[0],
) {
  return {
    queryKey: getInfoVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfoVersion<
  TData = Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.version.get({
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

export function getInfraNodesQueryKey() {
  return ['infra', '/infra/nodes'] as const
}

export function getInfraNodesQueryOptions(options?: Parameters<typeof client.infra.nodes.get>[0]) {
  return {
    queryKey: getInfraNodesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.infra.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfraNodes<
  TData = Extract<Awaited<ReturnType<typeof client.infra.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.infra.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.infra.nodes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.infra.nodes.get>>, { error: null }>['data'],
          ReturnType<typeof getInfraNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.infra.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfraNodesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.infra.nodes.get({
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

export function getInfraNodesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.infra.nodes>[0]>,
) {
  return ['infra', '/infra/nodes/{id}', toValue(params)] as const
}

export function getInfraNodesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.infra.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.infra.nodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getInfraNodesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.infra
        .nodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInfraNodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.infra.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInfraNodesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.infra.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInfraNodesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.infra
          .nodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMicroSegRecommendedRulesMutationKey() {
  return ['micro-seg', '/micro-seg/recommended-rules', 'POST'] as const
}

export function getPostMicroSegRecommendedRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['micro-seg']['recommended-rules']['post']>[0]
      options?: Parameters<(typeof client)['micro-seg']['recommended-rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMicroSegRecommendedRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['micro-seg']['recommended-rules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMicroSegRecommendedRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['micro-seg']['recommended-rules']['post']>[0]
            options?: Parameters<(typeof client)['micro-seg']['recommended-rules']['post']>[1]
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
  const mutationDefaults = getPostMicroSegRecommendedRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMicroSegRecommendedRulesNsxMutationKey() {
  return ['micro-seg', '/micro-seg/recommended-rules/nsx', 'POST'] as const
}

export function getPostMicroSegRecommendedRulesNsxMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>[0]
      options?: Parameters<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMicroSegRecommendedRulesNsxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['micro-seg']['recommended-rules'].nsx.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMicroSegRecommendedRulesNsx<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>[0]
            options?: Parameters<
              (typeof client)['micro-seg']['recommended-rules']['nsx']['post']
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
  const mutationDefaults = getPostMicroSegRecommendedRulesNsxMutationOptions<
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

export function getPostSearchMutationKey() {
  return ['search', '/search', 'POST'] as const
}

export function getPostSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.post>[0]
      options?: Parameters<typeof client.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.search.post>[0]
            options?: Parameters<typeof client.search.post>[1]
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
  const mutationDefaults = getPostSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
