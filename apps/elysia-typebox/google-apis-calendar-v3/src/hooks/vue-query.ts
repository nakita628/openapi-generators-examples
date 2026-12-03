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

export function getCalendarsKey() {
  return ['calendars'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getColorsKey() {
  return ['colors'] as const
}

export function getFreeBusyKey() {
  return ['freeBusy'] as const
}

export function getUsersKey() {
  return ['users'] as const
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.calendars.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.calendars.post>[0]
            options?: Parameters<typeof client.calendars.post>[1]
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

export function getCalendarsCalendarIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
) {
  return ['calendars', '/calendars/{calendarId}', toValue(params)] as const
}

export function getCalendarsCalendarIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: Parameters<ReturnType<typeof client.calendars>['get']>[0],
) {
  return {
    queryKey: computed(() => getCalendarsCalendarIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCalendarsCalendarId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calendars>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calendars>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calendars>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsCalendarIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calendars>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCalendarsCalendarIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .calendars(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCalendarsCalendarIdMutationKey() {
  return ['calendars', '/calendars/{calendarId}', 'PUT'] as const
}

export function getPutCalendarsCalendarIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calendars>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>) {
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
    mutationKey: getPutCalendarsCalendarIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calendars(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCalendarsCalendarId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calendars>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCalendarsCalendarIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCalendarsCalendarIdMutationKey() {
  return ['calendars', '/calendars/{calendarId}', 'DELETE'] as const
}

export function getDeleteCalendarsCalendarIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>) {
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
    mutationKey: getDeleteCalendarsCalendarIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calendars(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCalendarsCalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCalendarsCalendarIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchCalendarsCalendarIdMutationKey() {
  return ['calendars', '/calendars/{calendarId}', 'PATCH'] as const
}

export function getPatchCalendarsCalendarIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calendars>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calendars>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.calendars>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCalendarsCalendarIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calendars(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCalendarsCalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calendars>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calendars>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['patch']>[1]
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
  const mutationDefaults = getPatchCalendarsCalendarIdMutationOptions<TError, TOnMutateResult>(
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

export function getCalendarsCalendarIdAclQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: Parameters<ReturnType<typeof client.calendars>['acl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calendars', '/calendars/{calendarId}/acl', toValue(params), keyArgs] as const
}

export function getCalendarsCalendarIdAclQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: Parameters<ReturnType<typeof client.calendars>['acl']['get']>[0],
) {
  return {
    queryKey: computed(() => getCalendarsCalendarIdAclQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .acl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCalendarsCalendarIdAcl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsCalendarIdAclQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calendars>['acl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCalendarsCalendarIdAclQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .calendars(toValue(params))
          .acl.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCalendarsCalendarIdAclMutationKey() {
  return ['calendars', '/calendars/{calendarId}/acl', 'POST'] as const
}

export function getPostCalendarsCalendarIdAclMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calendars>['acl']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calendars>['acl']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalendarsCalendarIdAclMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calendars(toValue(params)).acl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCalendarsCalendarIdAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calendars>['acl']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['acl']['post']>[1]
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
  const mutationDefaults = getPostCalendarsCalendarIdAclMutationOptions<TError, TOnMutateResult>(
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

export function getPostCalendarsCalendarIdAclWatchMutationKey() {
  return ['calendars', '/calendars/{calendarId}/acl/watch', 'POST'] as const
}

export function getPostCalendarsCalendarIdAclWatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['watch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calendars>['acl']['watch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calendars>['acl']['watch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalendarsCalendarIdAclWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calendars(toValue(params)).acl.watch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCalendarsCalendarIdAclWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['watch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calendars>['acl']['watch']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['acl']['watch']['post']>[1]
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
  const mutationDefaults = getPostCalendarsCalendarIdAclWatchMutationOptions<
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

export function getCalendarsCalendarIdAclRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['acl']>[0]>,
) {
  return [
    'calendars',
    '/calendars/{calendarId}/acl/{ruleId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCalendarsCalendarIdAclRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['acl']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCalendarsCalendarIdAclRuleIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .acl(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCalendarsCalendarIdAclRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['acl']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsCalendarIdAclRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCalendarsCalendarIdAclRuleIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .calendars(toValue(params))
          .acl(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCalendarsCalendarIdAclRuleIdMutationKey() {
  return ['calendars', '/calendars/{calendarId}/acl/{ruleId}', 'PUT'] as const
}

export function getPutCalendarsCalendarIdAclRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['acl']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCalendarsCalendarIdAclRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .acl(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCalendarsCalendarIdAclRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['acl']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>[1]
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
  const mutationDefaults = getPutCalendarsCalendarIdAclRuleIdMutationOptions<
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

export function getDeleteCalendarsCalendarIdAclRuleIdMutationKey() {
  return ['calendars', '/calendars/{calendarId}/acl/{ruleId}', 'DELETE'] as const
}

export function getDeleteCalendarsCalendarIdAclRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['acl']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCalendarsCalendarIdAclRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .acl(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCalendarsCalendarIdAclRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['acl']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']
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
  const mutationDefaults = getDeleteCalendarsCalendarIdAclRuleIdMutationOptions<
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

export function getPatchCalendarsCalendarIdAclRuleIdMutationKey() {
  return ['calendars', '/calendars/{calendarId}/acl/{ruleId}', 'PATCH'] as const
}

export function getPatchCalendarsCalendarIdAclRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['acl']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCalendarsCalendarIdAclRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .acl(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCalendarsCalendarIdAclRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['acl']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>[1]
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
  const mutationDefaults = getPatchCalendarsCalendarIdAclRuleIdMutationOptions<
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

export function getPostCalendarsCalendarIdClearMutationKey() {
  return ['calendars', '/calendars/{calendarId}/clear', 'POST'] as const
}

export function getPostCalendarsCalendarIdClearMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['clear']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calendars>['clear']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.calendars>['clear']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calendars>['clear']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalendarsCalendarIdClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calendars(toValue(params)).clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCalendarsCalendarIdClear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['clear']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calendars>['clear']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.calendars>['clear']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['clear']['post']>[1]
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
  const mutationDefaults = getPostCalendarsCalendarIdClearMutationOptions<TError, TOnMutateResult>(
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

export function getCalendarsCalendarIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: Parameters<ReturnType<typeof client.calendars>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calendars', '/calendars/{calendarId}/events', toValue(params), keyArgs] as const
}

export function getCalendarsCalendarIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: Parameters<ReturnType<typeof client.calendars>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getCalendarsCalendarIdEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCalendarsCalendarIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsCalendarIdEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calendars>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCalendarsCalendarIdEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .calendars(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCalendarsCalendarIdEventsMutationKey() {
  return ['calendars', '/calendars/{calendarId}/events', 'POST'] as const
}

export function getPostCalendarsCalendarIdEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calendars>['events']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calendars>['events']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalendarsCalendarIdEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calendars(toValue(params)).events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCalendarsCalendarIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calendars>['events']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['events']['post']>[1]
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
  const mutationDefaults = getPostCalendarsCalendarIdEventsMutationOptions<TError, TOnMutateResult>(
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

export function getPostCalendarsCalendarIdEventsImportMutationKey() {
  return ['calendars', '/calendars/{calendarId}/events/import', 'POST'] as const
}

export function getPostCalendarsCalendarIdEventsImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calendars>['events']['import']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calendars>['events']['import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalendarsCalendarIdEventsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .events.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCalendarsCalendarIdEventsImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['import']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calendars>['events']['import']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['events']['import']['post']>[1]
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
  const mutationDefaults = getPostCalendarsCalendarIdEventsImportMutationOptions<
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

export function getPostCalendarsCalendarIdEventsQuickAddMutationKey() {
  return ['calendars', '/calendars/{calendarId}/events/quickAdd', 'POST'] as const
}

export function getPostCalendarsCalendarIdEventsQuickAddMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['quickAdd']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['quickAdd']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.calendars>['events']['quickAdd']['post']>[0]
      options: Parameters<ReturnType<typeof client.calendars>['events']['quickAdd']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalendarsCalendarIdEventsQuickAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .events.quickAdd.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCalendarsCalendarIdEventsQuickAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['quickAdd']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['quickAdd']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.calendars>['events']['quickAdd']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.calendars>['events']['quickAdd']['post']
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
  const mutationDefaults = getPostCalendarsCalendarIdEventsQuickAddMutationOptions<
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

export function getPostCalendarsCalendarIdEventsWatchMutationKey() {
  return ['calendars', '/calendars/{calendarId}/events/watch', 'POST'] as const
}

export function getPostCalendarsCalendarIdEventsWatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['watch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calendars>['events']['watch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calendars>['events']['watch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalendarsCalendarIdEventsWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .events.watch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCalendarsCalendarIdEventsWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['watch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calendars>['events']['watch']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['events']['watch']['post']>[1]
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
  const mutationDefaults = getPostCalendarsCalendarIdEventsWatchMutationOptions<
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

export function getCalendarsCalendarIdEventsEventIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['events']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'calendars',
    '/calendars/{calendarId}/events/{eventId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCalendarsCalendarIdEventsEventIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['events']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCalendarsCalendarIdEventsEventIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .events(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCalendarsCalendarIdEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['events']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsCalendarIdEventsEventIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCalendarsCalendarIdEventsEventIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .calendars(toValue(params))
          .events(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCalendarsCalendarIdEventsEventIdMutationKey() {
  return ['calendars', '/calendars/{calendarId}/events/{eventId}', 'PUT'] as const
}

export function getPutCalendarsCalendarIdEventsEventIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['events']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCalendarsCalendarIdEventsEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .events(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCalendarsCalendarIdEventsEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['events']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.calendars>['events']>['put']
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
  const mutationDefaults = getPutCalendarsCalendarIdEventsEventIdMutationOptions<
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

export function getDeleteCalendarsCalendarIdEventsEventIdMutationKey() {
  return ['calendars', '/calendars/{calendarId}/events/{eventId}', 'DELETE'] as const
}

export function getDeleteCalendarsCalendarIdEventsEventIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['events']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCalendarsCalendarIdEventsEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .events(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCalendarsCalendarIdEventsEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['events']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.calendars>['events']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.calendars>['events']>['delete']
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
  const mutationDefaults = getDeleteCalendarsCalendarIdEventsEventIdMutationOptions<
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

export function getPatchCalendarsCalendarIdEventsEventIdMutationKey() {
  return ['calendars', '/calendars/{calendarId}/events/{eventId}', 'PATCH'] as const
}

export function getPatchCalendarsCalendarIdEventsEventIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['events']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCalendarsCalendarIdEventsEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .events(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCalendarsCalendarIdEventsEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['events']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.calendars>['events']>['patch']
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
  const mutationDefaults = getPatchCalendarsCalendarIdEventsEventIdMutationOptions<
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

export function getCalendarsCalendarIdEventsEventIdInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['events']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'calendars',
    '/calendars/{calendarId}/events/{eventId}/instances',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCalendarsCalendarIdEventsEventIdInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['events']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCalendarsCalendarIdEventsEventIdInstancesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .events(toValue(params2))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCalendarsCalendarIdEventsEventIdInstances<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['events']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsCalendarIdEventsEventIdInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCalendarsCalendarIdEventsEventIdInstancesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .calendars(toValue(params))
          .events(toValue(params2))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCalendarsCalendarIdEventsEventIdMoveMutationKey() {
  return ['calendars', '/calendars/{calendarId}/events/{eventId}/move', 'POST'] as const
}

export function getPostCalendarsCalendarIdEventsEventIdMoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['events']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalendarsCalendarIdEventsEventIdMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calendars(toValue(params))
        .events(toValue(params2))
        .move.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCalendarsCalendarIdEventsEventIdMove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars>['events']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']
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
  const mutationDefaults = getPostCalendarsCalendarIdEventsEventIdMoveMutationOptions<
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

export function getPostChannelsStopMutationKey() {
  return ['channels', '/channels/stop', 'POST'] as const
}

export function getPostChannelsStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.stop.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.stop.post>[0]
      options?: Parameters<typeof client.channels.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsStop<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.channels.stop.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.channels.stop.post>[0]
            options?: Parameters<typeof client.channels.stop.post>[1]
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
  const mutationDefaults = getPostChannelsStopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getColorsQueryKey() {
  return ['colors', '/colors'] as const
}

export function getColorsQueryOptions(options?: Parameters<typeof client.colors.get>[0]) {
  return {
    queryKey: getColorsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.colors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useColors<
  TData = Extract<Awaited<ReturnType<typeof client.colors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.colors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.colors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.colors.get>>, { error: null }>['data'],
          ReturnType<typeof getColorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.colors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getColorsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.colors.get({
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

export function getPostFreeBusyMutationKey() {
  return ['freeBusy', '/freeBusy', 'POST'] as const
}

export function getPostFreeBusyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.freeBusy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.freeBusy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.freeBusy.post>[0]
      options?: Parameters<typeof client.freeBusy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFreeBusyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.freeBusy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFreeBusy<
  TError = Exclude<Awaited<ReturnType<typeof client.freeBusy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.freeBusy.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.freeBusy.post>[0]
            options?: Parameters<typeof client.freeBusy.post>[1]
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
  const mutationDefaults = getPostFreeBusyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMeCalendarListQueryKey(
  options?: Parameters<typeof client.users.me.calendarList.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me/calendarList', keyArgs] as const
}

export function getUsersMeCalendarListQueryOptions(
  options?: Parameters<typeof client.users.me.calendarList.get>[0],
) {
  return {
    queryKey: getUsersMeCalendarListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.calendarList.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMeCalendarList<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.calendarList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.calendarList.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.calendarList.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.users.me.calendarList.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersMeCalendarListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.calendarList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeCalendarListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.calendarList.get({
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

export function getPostUsersMeCalendarListMutationKey() {
  return ['users', '/users/me/calendarList', 'POST'] as const
}

export function getPostUsersMeCalendarListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.calendarList.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.calendarList.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.calendarList.post>[0]
      options?: Parameters<typeof client.users.me.calendarList.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeCalendarListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.calendarList.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeCalendarList<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.calendarList.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.calendarList.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.users.me.calendarList.post>[0]
            options?: Parameters<typeof client.users.me.calendarList.post>[1]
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
  const mutationDefaults = getPostUsersMeCalendarListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersMeCalendarListWatchMutationKey() {
  return ['users', '/users/me/calendarList/watch', 'POST'] as const
}

export function getPostUsersMeCalendarListWatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.calendarList.watch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.calendarList.watch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.calendarList.watch.post>[0]
      options?: Parameters<typeof client.users.me.calendarList.watch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeCalendarListWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.calendarList.watch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeCalendarListWatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.calendarList.watch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.calendarList.watch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.users.me.calendarList.watch.post>[0]
            options?: Parameters<typeof client.users.me.calendarList.watch.post>[1]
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
  const mutationDefaults = getPostUsersMeCalendarListWatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMeCalendarListCalendarIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users.me.calendarList>[0]>,
) {
  return ['users', '/users/me/calendarList/{calendarId}', toValue(params)] as const
}

export function getUsersMeCalendarListCalendarIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users.me.calendarList>[0]>,
  options?: Parameters<ReturnType<typeof client.users.me.calendarList>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersMeCalendarListCalendarIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me
        .calendarList(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMeCalendarListCalendarId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users.me.calendarList>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersMeCalendarListCalendarIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users.me.calendarList>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersMeCalendarListCalendarIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me
          .calendarList(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUsersMeCalendarListCalendarIdMutationKey() {
  return ['users', '/users/me/calendarList/{calendarId}', 'PUT'] as const
}

export function getPutUsersMeCalendarListCalendarIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users.me.calendarList>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users.me.calendarList>['put']>[0]
      options?: Parameters<ReturnType<typeof client.users.me.calendarList>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersMeCalendarListCalendarIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.calendarList(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersMeCalendarListCalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users.me.calendarList>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users.me.calendarList>['put']>[0]
            options?: Parameters<ReturnType<typeof client.users.me.calendarList>['put']>[1]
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
  const mutationDefaults = getPutUsersMeCalendarListCalendarIdMutationOptions<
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

export function getDeleteUsersMeCalendarListCalendarIdMutationKey() {
  return ['users', '/users/me/calendarList/{calendarId}', 'DELETE'] as const
}

export function getDeleteUsersMeCalendarListCalendarIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users.me.calendarList>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users.me.calendarList>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users.me.calendarList>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersMeCalendarListCalendarIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me
        .calendarList(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersMeCalendarListCalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users.me.calendarList>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users.me.calendarList>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users.me.calendarList>['delete']>[1]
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
  const mutationDefaults = getDeleteUsersMeCalendarListCalendarIdMutationOptions<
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

export function getPatchUsersMeCalendarListCalendarIdMutationKey() {
  return ['users', '/users/me/calendarList/{calendarId}', 'PATCH'] as const
}

export function getPatchUsersMeCalendarListCalendarIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users.me.calendarList>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users.me.calendarList>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users.me.calendarList>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersMeCalendarListCalendarIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me
        .calendarList(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersMeCalendarListCalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users.me.calendarList>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users.me.calendarList>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users.me.calendarList>['patch']>[1]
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
  const mutationDefaults = getPatchUsersMeCalendarListCalendarIdMutationOptions<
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

export function getUsersMeSettingsQueryKey(
  options?: Parameters<typeof client.users.me.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me/settings', keyArgs] as const
}

export function getUsersMeSettingsQueryOptions(
  options?: Parameters<typeof client.users.me.settings.get>[0],
) {
  return {
    queryKey: getUsersMeSettingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMeSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.users.me.settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersMeSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeSettingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.settings.get({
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

export function getPostUsersMeSettingsWatchMutationKey() {
  return ['users', '/users/me/settings/watch', 'POST'] as const
}

export function getPostUsersMeSettingsWatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.settings.watch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.settings.watch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.settings.watch.post>[0]
      options?: Parameters<typeof client.users.me.settings.watch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeSettingsWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.settings.watch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeSettingsWatch<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.settings.watch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.settings.watch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.users.me.settings.watch.post>[0]
            options?: Parameters<typeof client.users.me.settings.watch.post>[1]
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
  const mutationDefaults = getPostUsersMeSettingsWatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMeSettingsSettingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users.me.settings>[0]>,
) {
  return ['users', '/users/me/settings/{setting}', toValue(params)] as const
}

export function getUsersMeSettingsSettingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users.me.settings>[0]>,
  options?: Parameters<ReturnType<typeof client.users.me.settings>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersMeSettingsSettingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me
        .settings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMeSettingsSetting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.me.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.settings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users.me.settings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.me.settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.me.settings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersMeSettingsSettingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users.me.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersMeSettingsSettingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me
          .settings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
