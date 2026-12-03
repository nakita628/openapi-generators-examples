import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1CloudPluginQueryKey(
  options: Parameters<(typeof client.api.v1)['cloud-plugin']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/cloud-plugin', keyArgs] as const
}

export function getApiV1CloudPluginQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cloud-plugin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cloud-plugin']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['cloud-plugin']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['cloud-plugin']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CloudPluginQueryKey>
  >({
    queryKey: getApiV1CloudPluginQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['cloud-plugin'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1CloudPlugin<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cloud-plugin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cloud-plugin']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['cloud-plugin']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CloudPluginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['cloud-plugin']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1CloudPluginQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiV1LlmApiQueryKey(
  options: Parameters<(typeof client.api.v1)['llm-api']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/llm-api', keyArgs] as const
}

export function getApiV1LlmApiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['llm-api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['llm-api']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api.v1)['llm-api']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.api.v1)['llm-api']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LlmApiQueryKey>
  >({
    queryKey: getApiV1LlmApiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['llm-api'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1LlmApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['llm-api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['llm-api']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['llm-api']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LlmApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['llm-api']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1LlmApiQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
