import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSchedulerKey() {
  return ['scheduler'] as const
}

export function getPostScheduler202609MeetingsCalendarKey() {
  return ['scheduler', '/scheduler/2026-09/meetings/calendar', 'POST'] as const
}

export function usePostScheduler202609MeetingsCalendar<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.scheduler)['2026-09']['meetings']['calendar']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.scheduler)['2026-09']['meetings']['calendar']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.scheduler)['2026-09']['meetings']['calendar']['post']>[0]
      options: Parameters<(typeof client.scheduler)['2026-09']['meetings']['calendar']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScheduler202609MeetingsCalendarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.scheduler)['2026-09']['meetings']['calendar']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.scheduler)['2026-09']['meetings']['calendar']['post']>[0]
        options: Parameters<(typeof client.scheduler)['2026-09']['meetings']['calendar']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.scheduler)['2026-09']['meetings']['calendar']['post']
            >[0]
            options: Parameters<
              (typeof client.scheduler)['2026-09']['meetings']['calendar']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.scheduler['2026-09'].meetings.calendar.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScheduler202609MeetingsMeetingLinksKey(
  options?: Parameters<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scheduler', '/scheduler/2026-09/meetings/meeting-links', keyArgs] as const
}

export function useGetScheduler202609MeetingsMeetingLinks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScheduler202609MeetingsMeetingLinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.scheduler['2026-09'].meetings['meeting-links'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScheduler202609MeetingsMeetingLinks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScheduler202609MeetingsMeetingLinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.scheduler['2026-09'].meetings['meeting-links'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScheduler202609MeetingsMeetingLinksBookKey() {
  return ['scheduler', '/scheduler/2026-09/meetings/meeting-links/book', 'POST'] as const
}

export function usePostScheduler202609MeetingsMeetingLinksBook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']
      >[0]
      options?: Parameters<
        (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScheduler202609MeetingsMeetingLinksBookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']
        >[0]
        options?: Parameters<
          (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']
            >[0]
            options?: Parameters<
              (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.scheduler['2026-09'].meetings[
          'meeting-links'
        ].book.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlugKey(
  params: Parameters<
    (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['availability-page']
  >[0],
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
    params,
    keyArgs,
  ] as const
}

export function useGetScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlug<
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
  params: Parameters<
    (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['availability-page']
  >[0],
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['availability-page']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlugKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.scheduler['2026-09'].meetings['meeting-links'].book['availability-page'](
            params,
          ).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlug<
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
  params: Parameters<
    (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['availability-page']
  >[0],
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']['availability-page']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlugKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.scheduler['2026-09'].meetings['meeting-links'].book['availability-page'](
            params,
          ).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetScheduler202609MeetingsMeetingLinksBookSlugKey(
  params: Parameters<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>[0],
  options: Parameters<
    ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'scheduler',
    '/scheduler/2026-09/meetings/meeting-links/book/{slug}',
    params,
    keyArgs,
  ] as const
}

export function useGetScheduler202609MeetingsMeetingLinksBookSlug<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>[0],
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScheduler202609MeetingsMeetingLinksBookSlugKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scheduler['2026-09'].meetings['meeting-links']
          .book(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScheduler202609MeetingsMeetingLinksBookSlug<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>[0],
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.scheduler)['2026-09']['meetings']['meeting-links']['book']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScheduler202609MeetingsMeetingLinksBookSlugKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scheduler['2026-09'].meetings['meeting-links']
          .book(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
