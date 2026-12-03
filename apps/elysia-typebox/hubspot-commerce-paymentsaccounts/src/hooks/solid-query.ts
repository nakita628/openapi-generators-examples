import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCommerceKey() {
  return ['commerce'] as const
}

export function getCommercePaymentAccounts202609StatusQueryKey() {
  return ['commerce', '/commerce/payment-accounts/2026-09/status'] as const
}

export function getCommercePaymentAccounts202609StatusQueryOptions<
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
  options?: Parameters<(typeof client.commerce)['payment-accounts']['2026-09']['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.commerce)['payment-accounts']['2026-09']['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommercePaymentAccounts202609StatusQueryKey>
  >({
    queryKey: getCommercePaymentAccounts202609StatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.commerce['payment-accounts']['2026-09'].status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCommercePaymentAccounts202609Status<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.commerce)['payment-accounts']['2026-09']['status']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCommercePaymentAccounts202609StatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.commerce)['payment-accounts']['2026-09']['status']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCommercePaymentAccounts202609StatusQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}
