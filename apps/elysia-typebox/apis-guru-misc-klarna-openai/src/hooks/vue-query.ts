import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getPublicOpenaiV0ProductsQueryOptions(
  options: Parameters<typeof client.public.openai.v0.products.get>[0],
) {
  return {
    queryKey: getPublicOpenaiV0ProductsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.public.openai.v0.products.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePublicOpenaiV0Products<
  TData = Extract<
    Awaited<ReturnType<typeof client.public.openai.v0.products.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.openai.v0.products.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.public.openai.v0.products.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.public.openai.v0.products.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPublicOpenaiV0ProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.public.openai.v0.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPublicOpenaiV0ProductsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.public.openai.v0.products.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
