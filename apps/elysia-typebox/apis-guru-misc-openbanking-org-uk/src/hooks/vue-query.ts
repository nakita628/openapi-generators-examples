import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getAtmsQueryOptions(options?: Parameters<typeof client.atms.get>[0]) {
  return {
    queryKey: getAtmsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.atms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAtms<
  TData = Extract<Awaited<ReturnType<typeof client.atms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.atms.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.atms.get>>, { error: null }>['data'],
          ReturnType<typeof getAtmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.atms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAtmsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.atms.get({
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

export function getHeadAtmsQueryKey() {
  return ['atms', '/atms'] as const
}

export function getHeadAtmsQueryOptions(options?: Parameters<typeof client.atms.head>[0]) {
  return {
    queryKey: getHeadAtmsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.atms.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHeadAtms<
  TData = Extract<Awaited<ReturnType<typeof client.atms.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atms.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.atms.head>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.atms.head>>, { error: null }>['data'],
          ReturnType<typeof getHeadAtmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.atms.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeadAtmsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.atms.head({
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

export function getBranchesQueryKey() {
  return ['branches', '/branches'] as const
}

export function getBranchesQueryOptions(options?: Parameters<typeof client.branches.get>[0]) {
  return {
    queryKey: getBranchesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.branches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBranches<
  TData = Extract<Awaited<ReturnType<typeof client.branches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.branches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.branches.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.branches.get>>, { error: null }>['data'],
          ReturnType<typeof getBranchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.branches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBranchesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.branches.get({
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

export function getHeadBranchesQueryKey() {
  return ['branches', '/branches'] as const
}

export function getHeadBranchesQueryOptions(options?: Parameters<typeof client.branches.head>[0]) {
  return {
    queryKey: getHeadBranchesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.branches.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHeadBranches<
  TData = Extract<Awaited<ReturnType<typeof client.branches.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.branches.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.branches.head>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.branches.head>>, { error: null }>['data'],
          ReturnType<typeof getHeadBranchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.branches.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeadBranchesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.branches.head({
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

export function getBusinessCurrentAccountsQueryKey() {
  return ['business-current-accounts', '/business-current-accounts'] as const
}

export function getBusinessCurrentAccountsQueryOptions(
  options?: Parameters<(typeof client)['business-current-accounts']['get']>[0],
) {
  return {
    queryKey: getBusinessCurrentAccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['business-current-accounts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['business-current-accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['business-current-accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessCurrentAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['business-current-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBusinessCurrentAccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['business-current-accounts'].get({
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

export function getHeadBusinessCurrentAccountsQueryKey() {
  return ['business-current-accounts', '/business-current-accounts'] as const
}

export function getHeadBusinessCurrentAccountsQueryOptions(
  options?: Parameters<(typeof client)['business-current-accounts']['head']>[0],
) {
  return {
    queryKey: getHeadBusinessCurrentAccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['business-current-accounts'].head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['business-current-accounts']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['business-current-accounts']['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadBusinessCurrentAccountsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getHeadBusinessCurrentAccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['business-current-accounts'].head({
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

export function getCommercialCreditCardsQueryKey() {
  return ['commercial-credit-cards', '/commercial-credit-cards'] as const
}

export function getCommercialCreditCardsQueryOptions(
  options?: Parameters<(typeof client)['commercial-credit-cards']['get']>[0],
) {
  return {
    queryKey: getCommercialCreditCardsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['commercial-credit-cards'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['commercial-credit-cards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['commercial-credit-cards']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommercialCreditCardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['commercial-credit-cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommercialCreditCardsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['commercial-credit-cards'].get({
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

export function getHeadCommercialCreditCardsQueryKey() {
  return ['commercial-credit-cards', '/commercial-credit-cards'] as const
}

export function getHeadCommercialCreditCardsQueryOptions(
  options?: Parameters<(typeof client)['commercial-credit-cards']['head']>[0],
) {
  return {
    queryKey: getHeadCommercialCreditCardsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['commercial-credit-cards'].head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['commercial-credit-cards']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['commercial-credit-cards']['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadCommercialCreditCardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['commercial-credit-cards']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeadCommercialCreditCardsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['commercial-credit-cards'].head({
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

export function getPersonalCurrentAccountsQueryKey() {
  return ['personal-current-accounts', '/personal-current-accounts'] as const
}

export function getPersonalCurrentAccountsQueryOptions(
  options?: Parameters<(typeof client)['personal-current-accounts']['get']>[0],
) {
  return {
    queryKey: getPersonalCurrentAccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['personal-current-accounts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['personal-current-accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['personal-current-accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPersonalCurrentAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['personal-current-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPersonalCurrentAccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['personal-current-accounts'].get({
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

export function getHeadPersonalCurrentAccountsQueryKey() {
  return ['personal-current-accounts', '/personal-current-accounts'] as const
}

export function getHeadPersonalCurrentAccountsQueryOptions(
  options?: Parameters<(typeof client)['personal-current-accounts']['head']>[0],
) {
  return {
    queryKey: getHeadPersonalCurrentAccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['personal-current-accounts'].head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['personal-current-accounts']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['personal-current-accounts']['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadPersonalCurrentAccountsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getHeadPersonalCurrentAccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['personal-current-accounts'].head({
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

export function getUnsecuredSmeLoansQueryKey() {
  return ['unsecured-sme-loans', '/unsecured-sme-loans'] as const
}

export function getUnsecuredSmeLoansQueryOptions(
  options?: Parameters<(typeof client)['unsecured-sme-loans']['get']>[0],
) {
  return {
    queryKey: getUnsecuredSmeLoansQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['unsecured-sme-loans'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUnsecuredSmeLoansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['unsecured-sme-loans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUnsecuredSmeLoansQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['unsecured-sme-loans'].get({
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

export function getHeadUnsecuredSmeLoansQueryKey() {
  return ['unsecured-sme-loans', '/unsecured-sme-loans'] as const
}

export function getHeadUnsecuredSmeLoansQueryOptions(
  options?: Parameters<(typeof client)['unsecured-sme-loans']['head']>[0],
) {
  return {
    queryKey: getHeadUnsecuredSmeLoansQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['unsecured-sme-loans'].head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['unsecured-sme-loans']['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadUnsecuredSmeLoansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['unsecured-sme-loans']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeadUnsecuredSmeLoansQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['unsecured-sme-loans'].head({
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
