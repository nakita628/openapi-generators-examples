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

export function getSchedulerKey() {
  return ['scheduler'] as const
}

export function getPostScheduler202609MeetingsCalendarMutationKey() {
  return ['scheduler', '/scheduler/2026-09/meetings/calendar', 'POST'] as const
}

export function getPostScheduler202609MeetingsCalendarMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.scheduler)['2026-09']['meetings']['calendar']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.scheduler)['2026-09']['meetings']['calendar']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.scheduler)['2026-09']['meetings']['calendar']['post']>[0]
      options: Parameters<(typeof client.scheduler)['2026-09']['meetings']['calendar']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScheduler202609MeetingsCalendarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scheduler['2026-09'].meetings.calendar.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostScheduler202609MeetingsCalendar<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.scheduler)['2026-09']['meetings']['calendar']['post']>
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
              ReturnType<(typeof client.scheduler)['2026-09']['meetings']['calendar']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.scheduler)['2026-09']['meetings']['calendar']['post']
            >[0]
            options: Parameters<
              (typeof client.scheduler)['2026-09']['meetings']['calendar']['post']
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
  const mutationDefaults = getPostScheduler202609MeetingsCalendarMutationOptions<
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

export function getScheduler202609MeetingsMeetingLinksQueryKey(
  options?: Parameters<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scheduler', '/scheduler/2026-09/meetings/meeting-links', keyArgs] as const
}

export function getScheduler202609MeetingsMeetingLinksQueryOptions(
  options?: Parameters<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']>[0],
) {
  return {
    queryKey: getScheduler202609MeetingsMeetingLinksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scheduler['2026-09'].meetings['meeting-links'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useScheduler202609MeetingsMeetingLinks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getScheduler202609MeetingsMeetingLinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScheduler202609MeetingsMeetingLinksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scheduler['2026-09'].meetings['meeting-links'].get({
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

export function getPostScheduler202609MeetingsMeetingLinksBookMutationKey() {
  return ['scheduler', '/scheduler/2026-09/meetings/meeting-links/book', 'POST'] as const
}

export function getPostScheduler202609MeetingsMeetingLinksBookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']
      >[0]
      options?: Parameters<
        (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScheduler202609MeetingsMeetingLinksBookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scheduler['2026-09'].meetings['meeting-links'].book.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostScheduler202609MeetingsMeetingLinksBook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']>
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
                (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']
            >[0]
            options?: Parameters<
              (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']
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
  const mutationDefaults = getPostScheduler202609MeetingsMeetingLinksBookMutationOptions<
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

export function getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlugQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['availability-page']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['availability-page']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'scheduler',
    '/scheduler/2026-09/meetings/meeting-links/book/availability-page/{slug}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlugQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['availability-page']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['availability-page']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlugQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scheduler['2026-09'].meetings['meeting-links'].book[
        'availability-page'
      ](toValue(params)).get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlug<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['availability-page']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['availability-page']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['availability-page']
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['availability-page']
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
                  (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['availability-page']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['availability-page']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlugQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scheduler['2026-09'].meetings['meeting-links'].book[
          'availability-page'
        ](toValue(params)).get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getScheduler202609MeetingsMeetingLinksBookSlugQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'scheduler',
    '/scheduler/2026-09/meetings/meeting-links/book/{slug}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getScheduler202609MeetingsMeetingLinksBookSlugQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getScheduler202609MeetingsMeetingLinksBookSlugQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scheduler['2026-09'].meetings['meeting-links']
        .book(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useScheduler202609MeetingsMeetingLinksBookSlug<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']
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
                  (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getScheduler202609MeetingsMeetingLinksBookSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getScheduler202609MeetingsMeetingLinksBookSlugQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scheduler['2026-09'].meetings['meeting-links']
          .book(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
