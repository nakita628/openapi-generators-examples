import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getPublicKey() {
  return ['public'] as const
}

export function getPublicOpenaiV0ProductsQueryKey(
  options: Parameters<typeof client.public.openai.v0.products.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/openai/v0/products', keyArgs] as const
}

export function getPublicOpenaiV0ProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.public.openai.v0.products.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.openai.v0.products.get>>['error'], null>,
>(options: Parameters<typeof client.public.openai.v0.products.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.public.openai.v0.products.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPublicOpenaiV0ProductsQueryKey>
  >({
    queryKey: getPublicOpenaiV0ProductsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.public.openai.v0.products.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPublicOpenaiV0Products<
  TData = Extract<
    Awaited<ReturnType<typeof client.public.openai.v0.products.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.openai.v0.products.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.public.openai.v0.products.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPublicOpenaiV0ProductsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.public.openai.v0.products.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPublicOpenaiV0ProductsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
