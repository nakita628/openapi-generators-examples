import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getBusinessUnitsKey() {
  return ['business-units'] as const
}

export function getBusinessUnitsPublic202609BusinessUnitsUserUserIdQueryKey(
  params: Parameters<
    (typeof client)['business-units']['public']['2026-09']['business-units']['user']
  >[0],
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
    params,
    keyArgs,
  ] as const
}

export function getBusinessUnitsPublic202609BusinessUnitsUserUserIdQueryOptions<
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
  params: Parameters<
    (typeof client)['business-units']['public']['2026-09']['business-units']['user']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['business-units']['public']['2026-09']['business-units']['user']
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getBusinessUnitsPublic202609BusinessUnitsUserUserIdQueryKey>
  >({
    queryKey: getBusinessUnitsPublic202609BusinessUnitsUserUserIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['business-units'].public['2026-09']['business-units']
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<
    (typeof client)['business-units']['public']['2026-09']['business-units']['user']
  >[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getBusinessUnitsPublic202609BusinessUnitsUserUserIdQueryKey>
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
      ...getBusinessUnitsPublic202609BusinessUnitsUserUserIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessUnitsPublic202609BusinessUnitsUserUserId<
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
  params: Parameters<
    (typeof client)['business-units']['public']['2026-09']['business-units']['user']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getBusinessUnitsPublic202609BusinessUnitsUserUserIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getBusinessUnitsPublic202609BusinessUnitsUserUserIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
