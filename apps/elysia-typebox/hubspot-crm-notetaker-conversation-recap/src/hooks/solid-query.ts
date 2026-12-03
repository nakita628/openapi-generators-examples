import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createNotetaker202609ConversationRecapObjectTypeIdObjectId<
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
  params: () => Parameters<(typeof client.notetaker)['2026-09']['conversation']['recap']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotetaker202609ConversationRecapObjectTypeIdObjectIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
