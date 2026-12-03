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

export function getOcsKey() {
  return ['ocs'] as const
}

export function getPostOcsV2PhpAppsDavApiV1DirectMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/dav/api/v1/direct', 'POST'] as const
}

export function getPostOcsV2PhpAppsDavApiV1DirectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['direct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['direct']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['direct']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['direct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsDavApiV1DirectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.dav.api.v1.direct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsDavApiV1Direct<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['direct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['direct']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['direct']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['direct']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsDavApiV1DirectMutationOptions<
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

export function getOcsV2PhpAppsDavApiV1FederatedCalendarsPendingQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending'] as const
}

export function getOcsV2PhpAppsDavApiV1FederatedCalendarsPendingQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsDavApiV1FederatedCalendarsPendingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.dav.api.v1.federated_calendars.pending.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsDavApiV1FederatedCalendarsPending<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsDavApiV1FederatedCalendarsPendingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsDavApiV1FederatedCalendarsPendingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.dav.api.v1.federated_calendars.pending.get({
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

export function getPostOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending/{id}', 'POST'] as const
}

export function getPostOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.dav.api.v1.federated_calendars
        .pending(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsDavApiV1FederatedCalendarsPendingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
              >['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdMutationOptions<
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

export function getDeleteOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending/{id}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.dav.api.v1.federated_calendars
        .pending(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsDavApiV1FederatedCalendarsPendingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['federated_calendars']['pending']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdMutationOptions<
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

export function getOcsV2PhpAppsDavApiV1EventsUpcomingQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['events']['upcoming']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/dav/api/v1/events/upcoming', keyArgs] as const
}

export function getOcsV2PhpAppsDavApiV1EventsUpcomingQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['events']['upcoming']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsDavApiV1EventsUpcomingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.dav.api.v1.events.upcoming.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsDavApiV1EventsUpcoming<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['events']['upcoming']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['events']['upcoming']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['events']['upcoming']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['events']['upcoming']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsDavApiV1EventsUpcomingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['events']['upcoming']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsDavApiV1EventsUpcomingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.dav.api.v1.events.upcoming.get({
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

export function getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdNowQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>[0]
  >,
) {
  return ['ocs', '/ocs/v2.php/apps/dav/api/v1/outOfOffice/{userId}/now', toValue(params)] as const
}

export function getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdNowQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>[0]
  >,
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
    >['now']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdNowQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.dav.api.v1
        .outOfOffice(toValue(params))
        .now.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsDavApiV1OutOfOfficeUserIdNow<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
        >['now']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
        >['now']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
                >['now']['get']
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
                  (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
                >['now']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdNowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
      >['now']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdNowQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.dav.api.v1
          .outOfOffice(toValue(params))
          .now.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>[0]
  >,
) {
  return ['ocs', '/ocs/v2.php/apps/dav/api/v1/outOfOffice/{userId}', toValue(params)] as const
}

export function getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.dav.api.v1
        .outOfOffice(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsDavApiV1OutOfOfficeUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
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
                  (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.dav.api.v1
          .outOfOffice(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsDavApiV1OutOfOfficeUserIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/dav/api/v1/outOfOffice/{userId}', 'POST'] as const
}

export function getPostOcsV2PhpAppsDavApiV1OutOfOfficeUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsDavApiV1OutOfOfficeUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.dav.api.v1
        .outOfOffice(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsDavApiV1OutOfOfficeUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
              >['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsDavApiV1OutOfOfficeUserIdMutationOptions<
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

export function getDeleteOcsV2PhpAppsDavApiV1OutOfOfficeUserIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/dav/api/v1/outOfOffice/{userId}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsDavApiV1OutOfOfficeUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsDavApiV1OutOfOfficeUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.dav.api.v1
        .outOfOffice(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsDavApiV1OutOfOfficeUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dav']['api']['v1']['outOfOffice']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsDavApiV1OutOfOfficeUserIdMutationOptions<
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

export function getPostOcsV2PhpCalendarExportMutationKey() {
  return ['ocs', '/ocs/v2.php/calendar/export', 'POST'] as const
}

export function getPostOcsV2PhpCalendarExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['calendar']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['calendar']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['calendar']['export']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['calendar']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCalendarExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].calendar.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpCalendarExport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['calendar']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['calendar']['export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocs)['v2.php']['calendar']['export']['post']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['calendar']['export']['post']>[1]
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
  const mutationDefaults = getPostOcsV2PhpCalendarExportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpCalendarImportMutationKey() {
  return ['ocs', '/ocs/v2.php/calendar/import', 'POST'] as const
}

export function getPostOcsV2PhpCalendarImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['calendar']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['calendar']['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['calendar']['import']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['calendar']['import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCalendarImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].calendar.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpCalendarImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['calendar']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['calendar']['import']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocs)['v2.php']['calendar']['import']['post']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['calendar']['import']['post']>[1]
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
  const mutationDefaults = getPostOcsV2PhpCalendarImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpContactsImportMutationKey() {
  return ['ocs', '/ocs/v2.php/contacts/import', 'POST'] as const
}

export function getPostOcsV2PhpContactsImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['contacts']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['contacts']['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['contacts']['import']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['contacts']['import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpContactsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].contacts.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpContactsImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['contacts']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['contacts']['import']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocs)['v2.php']['contacts']['import']['post']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['contacts']['import']['post']>[1]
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
  const mutationDefaults = getPostOcsV2PhpContactsImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
