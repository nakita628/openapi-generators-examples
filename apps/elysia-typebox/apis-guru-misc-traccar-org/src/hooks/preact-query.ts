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
import { computed } from 'vue'
import { client } from '../lib'

export function getAttributesKey() {
  return ['attributes'] as const
}

export function getCalendarsKey() {
  return ['calendars'] as const
}

export function getCommandsKey() {
  return ['commands'] as const
}

export function getDevicesKey() {
  return ['devices'] as const
}

export function getDriversKey() {
  return ['drivers'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getGeofencesKey() {
  return ['geofences'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getMaintenanceKey() {
  return ['maintenance'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getPermissionsKey() {
  return ['permissions'] as const
}

export function getPositionsKey() {
  return ['positions'] as const
}

export function getReportsKey() {
  return ['reports'] as const
}

export function getServerKey() {
  return ['server'] as const
}

export function getSessionKey() {
  return ['session'] as const
}

export function getStatisticsKey() {
  return ['statistics'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getAttributesComputedQueryKey(
  options?: Parameters<typeof client.attributes.computed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attributes', '/attributes/computed', keyArgs] as const
}

export function getAttributesComputedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.attributes.computed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.computed.get>>['error'], null>,
>(options?: Parameters<typeof client.attributes.computed.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.attributes.computed.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAttributesComputedQueryKey>
  >({
    queryKey: getAttributesComputedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.attributes.computed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAttributesComputed<
  TData = Extract<
    Awaited<ReturnType<typeof client.attributes.computed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.computed.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.attributes.computed.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributesComputedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.attributes.computed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAttributesComputedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAttributesComputed<
  TData = Extract<
    Awaited<ReturnType<typeof client.attributes.computed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.computed.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.attributes.computed.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributesComputedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.attributes.computed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAttributesComputedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAttributesComputedMutationKey() {
  return ['attributes', '/attributes/computed', 'POST'] as const
}

export function getPostAttributesComputedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.computed.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.attributes.computed.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.attributes.computed.post>[0]
      options?: Parameters<typeof client.attributes.computed.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttributesComputedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attributes.computed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAttributesComputed<
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.computed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.attributes.computed.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.attributes.computed.post>[0]
          options?: Parameters<typeof client.attributes.computed.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAttributesComputedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAttributesComputedIdMutationKey() {
  return ['attributes', '/attributes/computed/{id}', 'PUT'] as const
}

export function getPutAttributesComputedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.computed>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.attributes.computed>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attributes.computed>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.attributes.computed>['put']>[0]
      options?: Parameters<ReturnType<typeof client.attributes.computed>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAttributesComputedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attributes.computed(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAttributesComputedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.computed>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.attributes.computed>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attributes.computed>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.attributes.computed>['put']>[0]
          options?: Parameters<ReturnType<typeof client.attributes.computed>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAttributesComputedIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAttributesComputedIdMutationKey() {
  return ['attributes', '/attributes/computed/{id}', 'DELETE'] as const
}

export function getDeleteAttributesComputedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.computed>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.attributes.computed>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attributes.computed>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.attributes.computed>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.attributes.computed>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAttributesComputedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attributes.computed(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAttributesComputedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.computed>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.attributes.computed>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attributes.computed>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.attributes.computed>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.attributes.computed>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAttributesComputedIdMutationOptions<TError, TOnMutateResult>(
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

export function getCalendarsQueryKey(options?: Parameters<typeof client.calendars.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calendars', '/calendars', keyArgs] as const
}

export function getCalendarsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.calendars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calendars.get>>['error'], null>,
>(options?: Parameters<typeof client.calendars.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.calendars.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCalendarsQueryKey>
  >({
    queryKey: getCalendarsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.calendars.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCalendars<
  TData = Extract<Awaited<ReturnType<typeof client.calendars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calendars.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.calendars.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.calendars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCalendarsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCalendars<
  TData = Extract<Awaited<ReturnType<typeof client.calendars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calendars.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.calendars.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.calendars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCalendarsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCalendarsMutationKey() {
  return ['calendars', '/calendars', 'POST'] as const
}

export function getPostCalendarsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.calendars.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.calendars.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.calendars.post>[0]
      options?: Parameters<typeof client.calendars.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalendarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calendars.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCalendars<
  TError = Exclude<Awaited<ReturnType<typeof client.calendars.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.calendars.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.calendars.post>[0]
          options?: Parameters<typeof client.calendars.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCalendarsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCalendarsIdMutationKey() {
  return ['calendars', '/calendars/{id}', 'PUT'] as const
}

export function getPutCalendarsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calendars>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.calendars>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calendars>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calendars>['put']>[0]
      options?: Parameters<ReturnType<typeof client.calendars>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCalendarsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calendars(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCalendarsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calendars>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.calendars>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.calendars>['put']>[0]
          options?: Parameters<ReturnType<typeof client.calendars>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCalendarsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCalendarsIdMutationKey() {
  return ['calendars', '/calendars/{id}', 'DELETE'] as const
}

export function getDeleteCalendarsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.calendars>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calendars>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.calendars>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.calendars>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCalendarsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calendars(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCalendarsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.calendars>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.calendars>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.calendars>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCalendarsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommandsQueryKey(options?: Parameters<typeof client.commands.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['commands', '/commands', keyArgs] as const
}

export function getCommandsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.commands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commands.get>>['error'], null>,
>(options?: Parameters<typeof client.commands.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.commands.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommandsQueryKey>
  >({
    queryKey: getCommandsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.commands.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommands<
  TData = Extract<Awaited<ReturnType<typeof client.commands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commands.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.commands.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommandsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommands<
  TData = Extract<Awaited<ReturnType<typeof client.commands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commands.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.commands.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommandsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCommandsMutationKey() {
  return ['commands', '/commands', 'POST'] as const
}

export function getPostCommandsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.commands.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.commands.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.commands.post>[0]
      options?: Parameters<typeof client.commands.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommandsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commands.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommands<
  TError = Exclude<Awaited<ReturnType<typeof client.commands.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.commands.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.commands.post>[0]
          options?: Parameters<typeof client.commands.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommandsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommandsSendQueryKey(options?: Parameters<typeof client.commands.send.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['commands', '/commands/send', keyArgs] as const
}

export function getCommandsSendQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.commands.send.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commands.send.get>>['error'], null>,
>(options?: Parameters<typeof client.commands.send.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.commands.send.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommandsSendQueryKey>
  >({
    queryKey: getCommandsSendQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.commands.send.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommandsSend<
  TData = Extract<Awaited<ReturnType<typeof client.commands.send.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commands.send.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.commands.send.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommandsSendQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commands.send.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommandsSendQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommandsSend<
  TData = Extract<Awaited<ReturnType<typeof client.commands.send.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commands.send.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.commands.send.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommandsSendQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commands.send.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommandsSendQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCommandsSendMutationKey() {
  return ['commands', '/commands/send', 'POST'] as const
}

export function getPostCommandsSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.commands.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.commands.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.commands.send.post>[0]
      options?: Parameters<typeof client.commands.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommandsSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commands.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommandsSend<
  TError = Exclude<Awaited<ReturnType<typeof client.commands.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.commands.send.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.commands.send.post>[0]
          options?: Parameters<typeof client.commands.send.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommandsSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommandsTypesQueryKey(
  options?: Parameters<typeof client.commands.types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['commands', '/commands/types', keyArgs] as const
}

export function getCommandsTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.commands.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commands.types.get>>['error'], null>,
>(options?: Parameters<typeof client.commands.types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.commands.types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommandsTypesQueryKey>
  >({
    queryKey: getCommandsTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.commands.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommandsTypes<
  TData = Extract<Awaited<ReturnType<typeof client.commands.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commands.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.commands.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommandsTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commands.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommandsTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommandsTypes<
  TData = Extract<Awaited<ReturnType<typeof client.commands.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commands.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.commands.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommandsTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commands.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommandsTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutCommandsIdMutationKey() {
  return ['commands', '/commands/{id}', 'PUT'] as const
}

export function getPutCommandsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.commands>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.commands>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.commands>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.commands>['put']>[0]
      options?: Parameters<ReturnType<typeof client.commands>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCommandsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commands(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCommandsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.commands>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.commands>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.commands>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.commands>['put']>[0]
          options?: Parameters<ReturnType<typeof client.commands>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCommandsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCommandsIdMutationKey() {
  return ['commands', '/commands/{id}', 'DELETE'] as const
}

export function getDeleteCommandsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.commands>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.commands>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.commands>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.commands>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.commands>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommandsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commands(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCommandsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.commands>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.commands>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.commands>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.commands>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.commands>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCommandsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDevices<
  TData = Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevices<
  TData = Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDevicesMutationKey() {
  return ['devices', '/devices', 'POST'] as const
}

export function getPostDevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.devices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.devices.post>[0]
      options?: Parameters<typeof client.devices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.devices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.devices.post>[0]
          options?: Parameters<typeof client.devices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutDevicesIdMutationKey() {
  return ['devices', '/devices/{id}', 'PUT'] as const
}

export function getPutDevicesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.devices>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.devices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.devices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDevicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDevicesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.devices>['put']>[0]
          options?: Parameters<ReturnType<typeof client.devices>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDevicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDevicesIdMutationKey() {
  return ['devices', '/devices/{id}', 'DELETE'] as const
}

export function getDeleteDevicesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.devices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.devices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDevicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDevicesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.devices>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.devices>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDevicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutDevicesIdAccumulatorsMutationKey() {
  return ['devices', '/devices/{id}/accumulators', 'PUT'] as const
}

export function getPutDevicesIdAccumulatorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['accumulators']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['accumulators']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.devices>['accumulators']['put']>[0]
      options?: Parameters<ReturnType<typeof client.devices>['accumulators']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDevicesIdAccumulatorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices(params).accumulators.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDevicesIdAccumulators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['accumulators']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['accumulators']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.devices>['accumulators']['put']>[0]
          options?: Parameters<ReturnType<typeof client.devices>['accumulators']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDevicesIdAccumulatorsMutationOptions<TError, TOnMutateResult>(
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

export function getDriversQueryKey(options?: Parameters<typeof client.drivers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['drivers', '/drivers', keyArgs] as const
}

export function getDriversQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.drivers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drivers.get>>['error'], null>,
>(options?: Parameters<typeof client.drivers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.drivers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDriversQueryKey>
  >({
    queryKey: getDriversQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.drivers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDrivers<
  TData = Extract<Awaited<ReturnType<typeof client.drivers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drivers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.drivers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDriversQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drivers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDriversQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDrivers<
  TData = Extract<Awaited<ReturnType<typeof client.drivers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drivers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.drivers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDriversQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drivers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDriversQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDriversMutationKey() {
  return ['drivers', '/drivers', 'POST'] as const
}

export function getPostDriversMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.drivers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.drivers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.drivers.post>[0]
      options?: Parameters<typeof client.drivers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDriversMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drivers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDrivers<
  TError = Exclude<Awaited<ReturnType<typeof client.drivers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.drivers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.drivers.post>[0]
          options?: Parameters<typeof client.drivers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDriversMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutDriversIdMutationKey() {
  return ['drivers', '/drivers/{id}', 'PUT'] as const
}

export function getPutDriversIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drivers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.drivers>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.drivers>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.drivers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.drivers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDriversIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drivers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDriversId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drivers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.drivers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.drivers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.drivers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.drivers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDriversIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDriversIdMutationKey() {
  return ['drivers', '/drivers/{id}', 'DELETE'] as const
}

export function getDeleteDriversIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drivers>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.drivers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.drivers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.drivers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.drivers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDriversIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drivers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDriversId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drivers>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.drivers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.drivers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.drivers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.drivers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDriversIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEventsIdQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{id}', params] as const
}

export function getEventsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsIdQueryKey>
  >({
    queryKey: getEventsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGeofencesQueryKey(options?: Parameters<typeof client.geofences.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['geofences', '/geofences', keyArgs] as const
}

export function getGeofencesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.geofences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.get>>['error'], null>,
>(options?: Parameters<typeof client.geofences.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.geofences.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGeofencesQueryKey>
  >({
    queryKey: getGeofencesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.geofences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGeofences<
  TData = Extract<Awaited<ReturnType<typeof client.geofences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.geofences.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGeofencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.geofences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGeofencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGeofences<
  TData = Extract<Awaited<ReturnType<typeof client.geofences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.geofences.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGeofencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.geofences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGeofencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGeofencesMutationKey() {
  return ['geofences', '/geofences', 'POST'] as const
}

export function getPostGeofencesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.geofences.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.geofences.post>[0]
      options?: Parameters<typeof client.geofences.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGeofencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGeofences<
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.geofences.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.geofences.post>[0]
          options?: Parameters<typeof client.geofences.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGeofencesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutGeofencesIdMutationKey() {
  return ['geofences', '/geofences/{id}', 'PUT'] as const
}

export function getPutGeofencesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.geofences>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.geofences>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.geofences>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.geofences>['put']>[0]
      options?: Parameters<ReturnType<typeof client.geofences>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGeofencesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofences(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGeofencesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.geofences>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.geofences>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.geofences>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.geofences>['put']>[0]
          options?: Parameters<ReturnType<typeof client.geofences>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGeofencesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGeofencesIdMutationKey() {
  return ['geofences', '/geofences/{id}', 'DELETE'] as const
}

export function getDeleteGeofencesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofences>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.geofences>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.geofences>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.geofences>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.geofences>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGeofencesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofences(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGeofencesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofences>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.geofences>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.geofences>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.geofences>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.geofences>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGeofencesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsQueryKey(options?: Parameters<typeof client.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups', keyArgs] as const
}

export function getGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsQueryKey>
  >({
    queryKey: getGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGroupsMutationKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function getPostGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.post>[0]
      options?: Parameters<typeof client.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.groups.post>[0]
          options?: Parameters<typeof client.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutGroupsIdMutationKey() {
  return ['groups', '/groups/{id}', 'PUT'] as const
}

export function getPutGroupsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['put']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGroupsIdMutationKey() {
  return ['groups', '/groups/{id}', 'DELETE'] as const
}

export function getDeleteGroupsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMaintenanceQueryKey(options?: Parameters<typeof client.maintenance.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['maintenance', '/maintenance', keyArgs] as const
}

export function getMaintenanceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.maintenance.get>>['error'], null>,
>(options?: Parameters<typeof client.maintenance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMaintenanceQueryKey>
  >({
    queryKey: getMaintenanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.maintenance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMaintenance<
  TData = Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.maintenance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMaintenanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.maintenance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMaintenanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMaintenance<
  TData = Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.maintenance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMaintenanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.maintenance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMaintenanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMaintenanceMutationKey() {
  return ['maintenance', '/maintenance', 'POST'] as const
}

export function getPostMaintenanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.maintenance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.maintenance.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.maintenance.post>[0]
      options?: Parameters<typeof client.maintenance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMaintenanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.maintenance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMaintenance<
  TError = Exclude<Awaited<ReturnType<typeof client.maintenance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.maintenance.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.maintenance.post>[0]
          options?: Parameters<typeof client.maintenance.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMaintenanceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutMaintenanceIdMutationKey() {
  return ['maintenance', '/maintenance/{id}', 'PUT'] as const
}

export function getPutMaintenanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.maintenance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.maintenance>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.maintenance>['put']>[0]
      options?: Parameters<ReturnType<typeof client.maintenance>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMaintenanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.maintenance(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMaintenanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.maintenance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maintenance>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.maintenance>['put']>[0]
          options?: Parameters<ReturnType<typeof client.maintenance>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMaintenanceIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMaintenanceIdMutationKey() {
  return ['maintenance', '/maintenance/{id}', 'DELETE'] as const
}

export function getDeleteMaintenanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.maintenance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.maintenance>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.maintenance>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.maintenance>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMaintenanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.maintenance(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMaintenanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.maintenance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maintenance>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.maintenance>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.maintenance>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMaintenanceIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationsQueryKey(options?: Parameters<typeof client.notifications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications', keyArgs] as const
}

export function getNotificationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(options?: Parameters<typeof client.notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsQueryKey>
  >({
    queryKey: getNotificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNotificationsMutationKey() {
  return ['notifications', '/notifications', 'POST'] as const
}

export function getPostNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notifications.post>[0]
      options?: Parameters<typeof client.notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.notifications.post>[0]
          options?: Parameters<typeof client.notifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNotificationsTestMutationKey() {
  return ['notifications', '/notifications/test', 'POST'] as const
}

export function getPostNotificationsTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.test.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.notifications.test.post>[0]
      options?: Parameters<typeof client.notifications.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationsTest<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.notifications.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.notifications.test.post>[0]
          options?: Parameters<typeof client.notifications.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationsTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationsTypesQueryKey() {
  return ['notifications', '/notifications/types'] as const
}

export function getNotificationsTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.types.get>>['error'], null>,
>(options?: Parameters<typeof client.notifications.types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsTypesQueryKey>
  >({
    queryKey: getNotificationsTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.notifications.types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNotificationsTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNotificationsTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.notifications.types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNotificationsTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutNotificationsIdMutationKey() {
  return ['notifications', '/notifications/{id}', 'PUT'] as const
}

export function getPutNotificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notifications>['put']>[0]
      options?: Parameters<ReturnType<typeof client.notifications>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.notifications>['put']>[0]
          options?: Parameters<ReturnType<typeof client.notifications>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNotificationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteNotificationsIdMutationKey() {
  return ['notifications', '/notifications/{id}', 'DELETE'] as const
}

export function getDeleteNotificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notifications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.notifications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.notifications>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.notifications>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNotificationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPermissionsMutationKey() {
  return ['permissions', '/permissions', 'POST'] as const
}

export function getPostPermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.permissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.permissions.post>[0]
      options?: Parameters<typeof client.permissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.permissions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.permissions.post>[0]
          options?: Parameters<typeof client.permissions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPermissionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePermissionsMutationKey() {
  return ['permissions', '/permissions', 'DELETE'] as const
}

export function getDeletePermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.permissions.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.permissions.delete>[0]
      options?: Parameters<typeof client.permissions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.permissions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.permissions.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.permissions.delete>[0]
          options?: Parameters<typeof client.permissions.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePermissionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPositionsQueryKey(options?: Parameters<typeof client.positions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['positions', '/positions', keyArgs] as const
}

export function getPositionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.positions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.positions.get>>['error'], null>,
>(options?: Parameters<typeof client.positions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.positions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPositionsQueryKey>
  >({
    queryKey: getPositionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.positions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePositions<
  TData = Extract<Awaited<ReturnType<typeof client.positions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.positions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.positions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPositionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPositionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePositions<
  TData = Extract<Awaited<ReturnType<typeof client.positions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.positions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.positions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPositionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPositionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportsEventsQueryKey(options: Parameters<typeof client.reports.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/events', keyArgs] as const
}

export function getReportsEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reports.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.events.get>>['error'], null>,
>(options: Parameters<typeof client.reports.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reports.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsEventsQueryKey>
  >({
    queryKey: getReportsEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportsEvents<
  TData = Extract<Awaited<ReturnType<typeof client.reports.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReportsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportsEvents<
  TData = Extract<Awaited<ReturnType<typeof client.reports.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReportsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportsRouteQueryKey(options: Parameters<typeof client.reports.route.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/route', keyArgs] as const
}

export function getReportsRouteQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reports.route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.route.get>>['error'], null>,
>(options: Parameters<typeof client.reports.route.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reports.route.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsRouteQueryKey>
  >({
    queryKey: getReportsRouteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.route.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportsRoute<
  TData = Extract<Awaited<ReturnType<typeof client.reports.route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.route.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.route.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsRouteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.route.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReportsRouteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportsRoute<
  TData = Extract<Awaited<ReturnType<typeof client.reports.route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.route.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.route.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsRouteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.route.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReportsRouteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportsStopsQueryKey(options: Parameters<typeof client.reports.stops.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/stops', keyArgs] as const
}

export function getReportsStopsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reports.stops.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.stops.get>>['error'], null>,
>(options: Parameters<typeof client.reports.stops.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reports.stops.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsStopsQueryKey>
  >({
    queryKey: getReportsStopsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.stops.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportsStops<
  TData = Extract<Awaited<ReturnType<typeof client.reports.stops.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.stops.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.stops.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsStopsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.stops.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReportsStopsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportsStops<
  TData = Extract<Awaited<ReturnType<typeof client.reports.stops.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.stops.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.stops.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsStopsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.stops.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReportsStopsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportsSummaryQueryKey(
  options: Parameters<typeof client.reports.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/summary', keyArgs] as const
}

export function getReportsSummaryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reports.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.summary.get>>['error'], null>,
>(options: Parameters<typeof client.reports.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reports.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsSummaryQueryKey>
  >({
    queryKey: getReportsSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.summary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportsSummary<
  TData = Extract<Awaited<ReturnType<typeof client.reports.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.summary.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReportsSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportsSummary<
  TData = Extract<Awaited<ReturnType<typeof client.reports.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.summary.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReportsSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportsTripsQueryKey(options: Parameters<typeof client.reports.trips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/trips', keyArgs] as const
}

export function getReportsTripsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reports.trips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.trips.get>>['error'], null>,
>(options: Parameters<typeof client.reports.trips.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reports.trips.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsTripsQueryKey>
  >({
    queryKey: getReportsTripsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.trips.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportsTrips<
  TData = Extract<Awaited<ReturnType<typeof client.reports.trips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.trips.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.trips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsTripsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.trips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReportsTripsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportsTrips<
  TData = Extract<Awaited<ReturnType<typeof client.reports.trips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.trips.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.trips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsTripsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.trips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReportsTripsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getServerQueryKey() {
  return ['server', '/server'] as const
}

export function getServerQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.server.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.get>>['error'], null>,
>(options?: Parameters<typeof client.server.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.server.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServerQueryKey>
  >({
    queryKey: getServerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServer<
  TData = Extract<Awaited<ReturnType<typeof client.server.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.server.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServer<
  TData = Extract<Awaited<ReturnType<typeof client.server.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.server.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutServerMutationKey() {
  return ['server', '/server', 'PUT'] as const
}

export function getPutServerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.server.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.server.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.server.put>[0]
      options?: Parameters<typeof client.server.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.server.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutServer<
  TError = Exclude<Awaited<ReturnType<typeof client.server.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.server.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.server.put>[0]
          options?: Parameters<typeof client.server.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutServerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSessionQueryKey(options?: Parameters<typeof client.session.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['session', '/session', keyArgs] as const
}

export function getSessionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.session.get>>['error'], null>,
>(options?: Parameters<typeof client.session.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSessionQueryKey>
  >({
    queryKey: getSessionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.session.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSession<
  TData = Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.session.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.session.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSessionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSession<
  TData = Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.session.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.session.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSessionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSessionMutationKey() {
  return ['session', '/session', 'POST'] as const
}

export function getPostSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.session.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.session.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.session.post>[0]
      options?: Parameters<typeof client.session.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.session.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSession<
  TError = Exclude<Awaited<ReturnType<typeof client.session.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.session.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.session.post>[0]
          options?: Parameters<typeof client.session.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSessionMutationKey() {
  return ['session', '/session', 'DELETE'] as const
}

export function getDeleteSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.session.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.session.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.session.delete>[0]
      options?: Parameters<typeof client.session.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.session.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSession<
  TError = Exclude<Awaited<ReturnType<typeof client.session.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.session.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.session.delete>[0]
          options?: Parameters<typeof client.session.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSessionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatisticsQueryKey(options: Parameters<typeof client.statistics.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics', keyArgs] as const
}

export function getStatisticsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.get>>['error'], null>,
>(options: Parameters<typeof client.statistics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsQueryKey>
  >({
    queryKey: getStatisticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatistics<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStatisticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatistics<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStatisticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options?: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUsersIdMutationKey() {
  return ['users', '/users/{id}', 'PUT'] as const
}

export function getPutUsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdMutationKey() {
  return ['users', '/users/{id}', 'DELETE'] as const
}

export function getDeleteUsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
