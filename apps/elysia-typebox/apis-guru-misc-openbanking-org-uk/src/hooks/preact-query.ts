import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getAtmsKey() {
  return ['atms'] as const
}

export function getBranchesKey() {
  return ['branches'] as const
}

export function getBusinessCurrentAccountsKey() {
  return ['business-current-accounts'] as const
}

export function getCommercialCreditCardsKey() {
  return ['commercial-credit-cards'] as const
}

export function getPersonalCurrentAccountsKey() {
  return ['personal-current-accounts'] as const
}

export function getUnsecuredSmeLoansKey() {
  return ['unsecured-sme-loans'] as const
}

export function getAtmsQueryKey() {
  return ['atms', '/atms'] as const
}

export function getAtmsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.atms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atms.get>>['error'], null>,
>(options?: Parameters<typeof client.atms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.atms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAtmsQueryKey>
  >({
    queryKey: getAtmsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.atms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAtms<
  TData = Extract<Awaited<ReturnType<typeof client.atms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.atms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAtmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.atms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAtmsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAtms<
  TData = Extract<Awaited<ReturnType<typeof client.atms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.atms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAtmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.atms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAtmsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHeadAtmsQueryKey() {
  return ['atms', '/atms'] as const
}

export function getHeadAtmsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.atms.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atms.head>>['error'], null>,
>(options?: Parameters<typeof client.atms.head>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.atms.head>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeadAtmsQueryKey>
  >({
    queryKey: getHeadAtmsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.atms.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeadAtms<
  TData = Extract<Awaited<ReturnType<typeof client.atms.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atms.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.atms.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadAtmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.atms.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeadAtmsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeadAtms<
  TData = Extract<Awaited<ReturnType<typeof client.atms.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atms.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.atms.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadAtmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.atms.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeadAtmsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBranchesQueryKey() {
  return ['branches', '/branches'] as const
}

export function getBranchesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.branches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.branches.get>>['error'], null>,
>(options?: Parameters<typeof client.branches.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.branches.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBranchesQueryKey>
  >({
    queryKey: getBranchesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.branches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBranches<
  TData = Extract<Awaited<ReturnType<typeof client.branches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.branches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.branches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.branches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBranchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBranches<
  TData = Extract<Awaited<ReturnType<typeof client.branches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.branches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.branches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.branches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBranchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHeadBranchesQueryKey() {
  return ['branches', '/branches'] as const
}

export function getHeadBranchesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.branches.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.branches.head>>['error'], null>,
>(options?: Parameters<typeof client.branches.head>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.branches.head>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeadBranchesQueryKey>
  >({
    queryKey: getHeadBranchesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.branches.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeadBranches<
  TData = Extract<Awaited<ReturnType<typeof client.branches.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.branches.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.branches.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.branches.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeadBranchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeadBranches<
  TData = Extract<Awaited<ReturnType<typeof client.branches.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.branches.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.branches.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.branches.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeadBranchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBusinessCurrentAccountsQueryKey() {
  return ['business-current-accounts', '/business-current-accounts'] as const
}

export function getBusinessCurrentAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['business-current-accounts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['business-current-accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessCurrentAccountsQueryKey>
  >({
    queryKey: getBusinessCurrentAccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['business-current-accounts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessCurrentAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['business-current-accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessCurrentAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['business-current-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBusinessCurrentAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBusinessCurrentAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['business-current-accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessCurrentAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['business-current-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBusinessCurrentAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHeadBusinessCurrentAccountsQueryKey() {
  return ['business-current-accounts', '/business-current-accounts'] as const
}

export function getHeadBusinessCurrentAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['head']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['business-current-accounts']['head']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['business-current-accounts']['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadBusinessCurrentAccountsQueryKey>
  >({
    queryKey: getHeadBusinessCurrentAccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['business-current-accounts'].head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeadBusinessCurrentAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['head']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['business-current-accounts']['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadBusinessCurrentAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['business-current-accounts']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeadBusinessCurrentAccountsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeadBusinessCurrentAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['head']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['business-current-accounts']['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadBusinessCurrentAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['business-current-accounts']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeadBusinessCurrentAccountsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommercialCreditCardsQueryKey() {
  return ['commercial-credit-cards', '/commercial-credit-cards'] as const
}

export function getCommercialCreditCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['commercial-credit-cards']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['commercial-credit-cards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommercialCreditCardsQueryKey>
  >({
    queryKey: getCommercialCreditCardsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['commercial-credit-cards'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommercialCreditCards<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['commercial-credit-cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommercialCreditCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['commercial-credit-cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommercialCreditCardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommercialCreditCards<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['commercial-credit-cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommercialCreditCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['commercial-credit-cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommercialCreditCardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHeadCommercialCreditCardsQueryKey() {
  return ['commercial-credit-cards', '/commercial-credit-cards'] as const
}

export function getHeadCommercialCreditCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['head']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['commercial-credit-cards']['head']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['commercial-credit-cards']['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadCommercialCreditCardsQueryKey>
  >({
    queryKey: getHeadCommercialCreditCardsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['commercial-credit-cards'].head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeadCommercialCreditCards<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['head']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['commercial-credit-cards']['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadCommercialCreditCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['commercial-credit-cards']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeadCommercialCreditCardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeadCommercialCreditCards<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['head']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['commercial-credit-cards']['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadCommercialCreditCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['commercial-credit-cards']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeadCommercialCreditCardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPersonalCurrentAccountsQueryKey() {
  return ['personal-current-accounts', '/personal-current-accounts'] as const
}

export function getPersonalCurrentAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['personal-current-accounts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['personal-current-accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPersonalCurrentAccountsQueryKey>
  >({
    queryKey: getPersonalCurrentAccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['personal-current-accounts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePersonalCurrentAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['personal-current-accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPersonalCurrentAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['personal-current-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPersonalCurrentAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePersonalCurrentAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['personal-current-accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPersonalCurrentAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['personal-current-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPersonalCurrentAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHeadPersonalCurrentAccountsQueryKey() {
  return ['personal-current-accounts', '/personal-current-accounts'] as const
}

export function getHeadPersonalCurrentAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['head']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['personal-current-accounts']['head']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['personal-current-accounts']['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadPersonalCurrentAccountsQueryKey>
  >({
    queryKey: getHeadPersonalCurrentAccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['personal-current-accounts'].head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeadPersonalCurrentAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['head']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['personal-current-accounts']['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadPersonalCurrentAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['personal-current-accounts']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeadPersonalCurrentAccountsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeadPersonalCurrentAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['head']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['personal-current-accounts']['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadPersonalCurrentAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['personal-current-accounts']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeadPersonalCurrentAccountsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUnsecuredSmeLoansQueryKey() {
  return ['unsecured-sme-loans', '/unsecured-sme-loans'] as const
}

export function getUnsecuredSmeLoansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['unsecured-sme-loans']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnsecuredSmeLoansQueryKey>
  >({
    queryKey: getUnsecuredSmeLoansQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['unsecured-sme-loans'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUnsecuredSmeLoans<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUnsecuredSmeLoansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['unsecured-sme-loans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUnsecuredSmeLoansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUnsecuredSmeLoans<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUnsecuredSmeLoansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['unsecured-sme-loans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUnsecuredSmeLoansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHeadUnsecuredSmeLoansQueryKey() {
  return ['unsecured-sme-loans', '/unsecured-sme-loans'] as const
}

export function getHeadUnsecuredSmeLoansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['head']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['unsecured-sme-loans']['head']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadUnsecuredSmeLoansQueryKey>
  >({
    queryKey: getHeadUnsecuredSmeLoansQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['unsecured-sme-loans'].head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeadUnsecuredSmeLoans<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['head']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadUnsecuredSmeLoansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['unsecured-sme-loans']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeadUnsecuredSmeLoansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeadUnsecuredSmeLoans<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['head']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadUnsecuredSmeLoansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['unsecured-sme-loans']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeadUnsecuredSmeLoansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
