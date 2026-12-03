import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createAtms<
  TData = Extract<Awaited<ReturnType<typeof client.atms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atms.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.atms.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAtmsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.atms.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAtmsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createHeadAtms<
  TData = Extract<Awaited<ReturnType<typeof client.atms.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atms.head>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.atms.head>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHeadAtmsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.atms.head>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHeadAtmsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBranches<
  TData = Extract<Awaited<ReturnType<typeof client.branches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.branches.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.branches.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBranchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.branches.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBranchesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createHeadBranches<
  TData = Extract<Awaited<ReturnType<typeof client.branches.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.branches.head>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.branches.head>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHeadBranchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.branches.head>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHeadBranchesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBusinessCurrentAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['business-current-accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBusinessCurrentAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['business-current-accounts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBusinessCurrentAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createHeadBusinessCurrentAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['business-current-accounts']['head']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['business-current-accounts']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadBusinessCurrentAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['business-current-accounts']['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHeadBusinessCurrentAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCommercialCreditCards<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['commercial-credit-cards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCommercialCreditCardsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['commercial-credit-cards']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCommercialCreditCardsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createHeadCommercialCreditCards<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['commercial-credit-cards']['head']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['commercial-credit-cards']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadCommercialCreditCardsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['commercial-credit-cards']['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHeadCommercialCreditCardsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPersonalCurrentAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['personal-current-accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPersonalCurrentAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['personal-current-accounts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPersonalCurrentAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createHeadPersonalCurrentAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['personal-current-accounts']['head']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['personal-current-accounts']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadPersonalCurrentAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['personal-current-accounts']['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHeadPersonalCurrentAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createUnsecuredSmeLoans<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnsecuredSmeLoansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['unsecured-sme-loans']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUnsecuredSmeLoansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createHeadUnsecuredSmeLoans<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['head']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadUnsecuredSmeLoansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['unsecured-sme-loans']['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHeadUnsecuredSmeLoansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
