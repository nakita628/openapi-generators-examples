import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1EmailDisposableQueryKey(
  options: Parameters<typeof client.v1.email.disposable.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email/disposable', keyArgs] as const
}

export function getV1EmailDisposableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.email.disposable.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.disposable.get>>['error'], null>,
>(options: Parameters<typeof client.v1.email.disposable.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.email.disposable.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1EmailDisposableQueryKey>
  >({
    queryKey: getV1EmailDisposableQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.email.disposable.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1EmailDisposable<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.email.disposable.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.disposable.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.email.disposable.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EmailDisposableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.email.disposable.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1EmailDisposableQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
