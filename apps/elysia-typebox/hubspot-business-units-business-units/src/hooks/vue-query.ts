import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getBusinessUnitsKey() {
  return ['business-units'] as const
}

export function getBusinessUnitsPublic202609BusinessUnitsUserUserIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['business-units']['public']['2026-09']['business-units']['user']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client)['business-units']['public']['2026-09']['business-units']['user']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'business-units',
    '/business-units/public/2026-09/business-units/user/{userId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBusinessUnitsPublic202609BusinessUnitsUserUserIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['business-units']['public']['2026-09']['business-units']['user']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client)['business-units']['public']['2026-09']['business-units']['user']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBusinessUnitsPublic202609BusinessUnitsUserUserIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['business-units'].public['2026-09']['business-units']
        .user(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBusinessUnitsPublic202609BusinessUnitsUserUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['business-units']['public']['2026-09']['business-units']['user']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['business-units']['public']['2026-09']['business-units']['user']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['business-units']['public']['2026-09']['business-units']['user']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['business-units']['public']['2026-09']['business-units']['user']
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
                  (typeof client)['business-units']['public']['2026-09']['business-units']['user']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessUnitsPublic202609BusinessUnitsUserUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['business-units']['public']['2026-09']['business-units']['user']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBusinessUnitsPublic202609BusinessUnitsUserUserIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['business-units'].public['2026-09']['business-units']
          .user(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
