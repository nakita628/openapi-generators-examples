import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getCommerceKey() {
  return ['commerce'] as const
}

export function getCommercePaymentAccounts202609StatusQueryKey() {
  return ['commerce', '/commerce/payment-accounts/2026-09/status'] as const
}

export function getCommercePaymentAccounts202609StatusQueryOptions(
  options?: Parameters<(typeof client.commerce)['payment-accounts']['2026-09']['status']['get']>[0],
) {
  return {
    queryKey: getCommercePaymentAccounts202609StatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.commerce['payment-accounts']['2026-09'].status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCommercePaymentAccounts202609Status<
  TData = Extract<
    Awaited<ReturnType<(typeof client.commerce)['payment-accounts']['2026-09']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['payment-accounts']['2026-09']['status']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.commerce)['payment-accounts']['2026-09']['status']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.commerce)['payment-accounts']['2026-09']['status']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommercePaymentAccounts202609StatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.commerce)['payment-accounts']['2026-09']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommercePaymentAccounts202609StatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.commerce['payment-accounts']['2026-09'].status.get({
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
