import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getGetareacodefromnumberKey() {
  return ['getareacodefromnumber'] as const
}

export function getGetareacodefromnumberQueryKey(
  options: Parameters<typeof client.getareacodefromnumber.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getareacodefromnumber', '/getareacodefromnumber', keyArgs] as const
}

export function getGetareacodefromnumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getareacodefromnumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getareacodefromnumber.get>>['error'], null>,
>(options: Parameters<typeof client.getareacodefromnumber.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getareacodefromnumber.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetareacodefromnumberQueryKey>
  >({
    queryKey: getGetareacodefromnumberQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getareacodefromnumber.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGetareacodefromnumber<
  TData = Extract<
    Awaited<ReturnType<typeof client.getareacodefromnumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getareacodefromnumber.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.getareacodefromnumber.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetareacodefromnumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getareacodefromnumber.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetareacodefromnumberQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
