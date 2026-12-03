import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getNotetakerKey() {
  return ['notetaker'] as const
}

export function getNotetaker202609ConversationRecapObjectTypeIdObjectIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.notetaker)['2026-09']['conversation']['recap']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>[0]
  >,
) {
  return [
    'notetaker',
    '/notetaker/2026-09/conversation/recap/{objectTypeId}/{objectId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNotetaker202609ConversationRecapObjectTypeIdObjectIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.notetaker)['2026-09']['conversation']['recap']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNotetaker202609ConversationRecapObjectTypeIdObjectIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notetaker['2026-09'].conversation
        .recap(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.notetaker)['2026-09']['conversation']['recap']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getNotetaker202609ConversationRecapObjectTypeIdObjectIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNotetaker202609ConversationRecapObjectTypeIdObjectIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notetaker['2026-09'].conversation
          .recap(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
