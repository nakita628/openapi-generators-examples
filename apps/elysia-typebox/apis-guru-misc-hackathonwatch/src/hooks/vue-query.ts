import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getHackathonsComingJsonQueryOptions(
  options?: Parameters<(typeof client.hackathons)['coming.json']['get']>[0],
) {
  return {
    queryKey: getHackathonsComingJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hackathons['coming.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHackathonsComingJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.hackathons)['coming.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hackathons)['coming.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.hackathons)['coming.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.hackathons)['coming.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHackathonsComingJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.hackathons)['coming.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHackathonsComingJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hackathons['coming.json'].get({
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

export function getSwaggerDocJsonQueryKey() {
  return ['swagger_doc.json', '/swagger_doc.json'] as const
}

export function getSwaggerDocJsonQueryOptions(
  options?: Parameters<(typeof client)['swagger_doc.json']['get']>[0],
) {
  return {
    queryKey: getSwaggerDocJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['swagger_doc.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSwaggerDocJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['swagger_doc.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['swagger_doc.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['swagger_doc.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['swagger_doc.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSwaggerDocJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['swagger_doc.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSwaggerDocJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['swagger_doc.json'].get({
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
