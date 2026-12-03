import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getHackathonsKey() {
  return ['hackathons'] as const
}

export function getSwaggerDocJsonKey() {
  return ['swagger_doc.json'] as const
}

export function getHackathonsComingJsonQueryKey(
  options?: Parameters<(typeof client.hackathons)['coming.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hackathons', '/hackathons/coming.json', keyArgs] as const
}

export function getHackathonsComingJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.hackathons)['coming.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hackathons)['coming.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.hackathons)['coming.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.hackathons)['coming.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHackathonsComingJsonQueryKey>
  >({
    queryKey: getHackathonsComingJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hackathons['coming.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHackathonsComingJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.hackathons)['coming.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hackathons)['coming.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.hackathons)['coming.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHackathonsComingJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.hackathons)['coming.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHackathonsComingJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSwaggerDocJsonQueryKey() {
  return ['swagger_doc.json', '/swagger_doc.json'] as const
}

export function getSwaggerDocJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['swagger_doc.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['swagger_doc.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['swagger_doc.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['swagger_doc.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSwaggerDocJsonQueryKey>
  >({
    queryKey: getSwaggerDocJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['swagger_doc.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSwaggerDocJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['swagger_doc.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['swagger_doc.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['swagger_doc.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSwaggerDocJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['swagger_doc.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSwaggerDocJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
