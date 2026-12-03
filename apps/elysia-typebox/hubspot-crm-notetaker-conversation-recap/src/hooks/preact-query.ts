import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getNotetakerKey() {
  return ['notetaker'] as const
}

export function getNotetaker202609ConversationRecapObjectTypeIdObjectIdQueryKey(
  params: Parameters<(typeof client.notetaker)['2026-09']['conversation']['recap']>[0],
  params2: Parameters<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>[0],
) {
  return [
    'notetaker',
    '/notetaker/2026-09/conversation/recap/{objectTypeId}/{objectId}',
    params,
    params2,
  ] as const
}

export function getNotetaker202609ConversationRecapObjectTypeIdObjectIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.notetaker)['2026-09']['conversation']['recap']>[0],
  params2: Parameters<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotetaker202609ConversationRecapObjectTypeIdObjectIdQueryKey>
  >({
    queryKey: getNotetaker202609ConversationRecapObjectTypeIdObjectIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notetaker['2026-09'].conversation
        .recap(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotetaker202609ConversationRecapObjectTypeIdObjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.notetaker)['2026-09']['conversation']['recap']>[0],
  params2: Parameters<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotetaker202609ConversationRecapObjectTypeIdObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNotetaker202609ConversationRecapObjectTypeIdObjectIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotetaker202609ConversationRecapObjectTypeIdObjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.notetaker)['2026-09']['conversation']['recap']>[0],
  params2: Parameters<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotetaker202609ConversationRecapObjectTypeIdObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNotetaker202609ConversationRecapObjectTypeIdObjectIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
