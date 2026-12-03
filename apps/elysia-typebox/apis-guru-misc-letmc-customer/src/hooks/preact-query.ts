import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getV2CustomerShortNameBranchBranchesQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/branch/branches', params, keyArgs] as const
}

export function getV2CustomerShortNameBranchBranchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameBranchBranchesQueryKey>
  >({
    queryKey: getV2CustomerShortNameBranchBranchesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .branch.branches.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameBranchBranches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameBranchBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNameBranchBranchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameBranchBranches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameBranchBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameBranchBranchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNameBranchBranchesBranchIDQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  params2: Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']>[0],
) {
  return ['v2', '/v2/customer/{shortName}/branch/branches/{branchID}', params, params2] as const
}

export function getV2CustomerShortNameBranchBranchesBranchIDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  params2: Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameBranchBranchesBranchIDQueryKey>
  >({
    queryKey: getV2CustomerShortNameBranchBranchesBranchIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .branch.branches(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameBranchBranchesBranchID<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  params2: Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameBranchBranchesBranchIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomerShortNameBranchBranchesBranchIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameBranchBranchesBranchID<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  params2: Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameBranchBranchesBranchIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameBranchBranchesBranchIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordAccountingQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/accounting', params, keyArgs] as const
}

export function getV2CustomerShortNameLandlordAccountingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameLandlordAccountingQueryKey>
  >({
    queryKey: getV2CustomerShortNameLandlordAccountingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .landlord.accounting.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameLandlordAccounting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordAccountingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNameLandlordAccountingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameLandlordAccounting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordAccountingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameLandlordAccountingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordDocumentQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/document', params, keyArgs] as const
}

export function getV2CustomerShortNameLandlordDocumentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameLandlordDocumentQueryKey>
  >({
    queryKey: getV2CustomerShortNameLandlordDocumentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .landlord.document.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameLandlordDocument<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordDocumentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNameLandlordDocumentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameLandlordDocument<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordDocumentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameLandlordDocumentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordInventoryQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/inventory', params, keyArgs] as const
}

export function getV2CustomerShortNameLandlordInventoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameLandlordInventoryQueryKey>
  >({
    queryKey: getV2CustomerShortNameLandlordInventoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .landlord.inventory.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameLandlordInventory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordInventoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNameLandlordInventoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameLandlordInventory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordInventoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameLandlordInventoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordInvoiceQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/invoice', params, keyArgs] as const
}

export function getV2CustomerShortNameLandlordInvoiceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameLandlordInvoiceQueryKey>
  >({
    queryKey: getV2CustomerShortNameLandlordInvoiceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .landlord.invoice.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameLandlordInvoice<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordInvoiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNameLandlordInvoiceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameLandlordInvoice<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordInvoiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameLandlordInvoiceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordLandlordcrmentriesQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<
    ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/landlordcrmentries', params, keyArgs] as const
}

export function getV2CustomerShortNameLandlordLandlordcrmentriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<
    ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameLandlordLandlordcrmentriesQueryKey>
  >({
    queryKey: getV2CustomerShortNameLandlordLandlordcrmentriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .landlord.landlordcrmentries.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameLandlordLandlordcrmentries<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordLandlordcrmentriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNameLandlordLandlordcrmentriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameLandlordLandlordcrmentries<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordLandlordcrmentriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameLandlordLandlordcrmentriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordMaintenanceQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/maintenance', params, keyArgs] as const
}

export function getV2CustomerShortNameLandlordMaintenanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameLandlordMaintenanceQueryKey>
  >({
    queryKey: getV2CustomerShortNameLandlordMaintenanceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .landlord.maintenance.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameLandlordMaintenance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordMaintenanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNameLandlordMaintenanceQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameLandlordMaintenance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordMaintenanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameLandlordMaintenanceQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordProfitlossQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/profitloss', params, keyArgs] as const
}

export function getV2CustomerShortNameLandlordProfitlossQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameLandlordProfitlossQueryKey>
  >({
    queryKey: getV2CustomerShortNameLandlordProfitlossQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .landlord.profitloss.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameLandlordProfitloss<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordProfitlossQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNameLandlordProfitlossQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameLandlordProfitloss<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordProfitlossQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameLandlordProfitlossQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordRentarrearsQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/rentarrears', params, keyArgs] as const
}

export function getV2CustomerShortNameLandlordRentarrearsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameLandlordRentarrearsQueryKey>
  >({
    queryKey: getV2CustomerShortNameLandlordRentarrearsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .landlord.rentarrears.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameLandlordRentarrears<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordRentarrearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNameLandlordRentarrearsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameLandlordRentarrears<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordRentarrearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameLandlordRentarrearsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordSasQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/sas', params, keyArgs] as const
}

export function getV2CustomerShortNameLandlordSasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameLandlordSasQueryKey>
  >({
    queryKey: getV2CustomerShortNameLandlordSasQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .landlord.sas.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameLandlordSas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordSasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNameLandlordSasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameLandlordSas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordSasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameLandlordSasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordSettingsQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/settings', params, keyArgs] as const
}

export function getV2CustomerShortNameLandlordSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameLandlordSettingsQueryKey>
  >({
    queryKey: getV2CustomerShortNameLandlordSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .landlord.settings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameLandlordSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNameLandlordSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameLandlordSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameLandlordSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordSummaryQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/summary', params, keyArgs] as const
}

export function getV2CustomerShortNameLandlordSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameLandlordSummaryQueryKey>
  >({
    queryKey: getV2CustomerShortNameLandlordSummaryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .landlord.summary.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameLandlordSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNameLandlordSummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameLandlordSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameLandlordSummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordTenancyQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/tenancy', params, keyArgs] as const
}

export function getV2CustomerShortNameLandlordTenancyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameLandlordTenancyQueryKey>
  >({
    queryKey: getV2CustomerShortNameLandlordTenancyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .landlord.tenancy.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameLandlordTenancy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordTenancyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNameLandlordTenancyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameLandlordTenancy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordTenancyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameLandlordTenancyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2CustomerShortNameLandlordTenancyMaintenancePreferenceMutationKey() {
  return ['v2', '/v2/customer/{shortName}/landlord/tenancy/maintenance/preference', 'POST'] as const
}

export function getPostV2CustomerShortNameLandlordTenancyMaintenancePreferenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.customer
        >['landlord']['tenancy']['maintenance']['preference']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v2.customer
          >['landlord']['tenancy']['maintenance']['preference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          typeof client.v2.customer
        >['landlord']['tenancy']['maintenance']['preference']['post']
      >[0]
      options: Parameters<
        ReturnType<
          typeof client.v2.customer
        >['landlord']['tenancy']['maintenance']['preference']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomerShortNameLandlordTenancyMaintenancePreferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customer(params)
        .landlord.tenancy.maintenance.preference.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomerShortNameLandlordTenancyMaintenancePreference<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.customer
        >['landlord']['tenancy']['maintenance']['preference']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.customer
              >['landlord']['tenancy']['maintenance']['preference']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.v2.customer
            >['landlord']['tenancy']['maintenance']['preference']['post']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.v2.customer
            >['landlord']['tenancy']['maintenance']['preference']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2CustomerShortNameLandlordTenancyMaintenancePreferenceMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordTenancyagreementQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<
    ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/tenancyagreement', params, keyArgs] as const
}

export function getV2CustomerShortNameLandlordTenancyagreementQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<
    ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameLandlordTenancyagreementQueryKey>
  >({
    queryKey: getV2CustomerShortNameLandlordTenancyagreementQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .landlord.tenancyagreement.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameLandlordTenancyagreement<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordTenancyagreementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNameLandlordTenancyagreementQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameLandlordTenancyagreement<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameLandlordTenancyagreementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameLandlordTenancyagreementQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNamePhotoDownloadQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['photo']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/photo/download', params, keyArgs] as const
}

export function getV2CustomerShortNamePhotoDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['photo']['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNamePhotoDownloadQueryKey>
  >({
    queryKey: getV2CustomerShortNamePhotoDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .photo.download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNamePhotoDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNamePhotoDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['photo']['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNamePhotoDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNamePhotoDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNamePhotoDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['photo']['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNamePhotoDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNamePropertyPropertyIDPhotosQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  params2: Parameters<ReturnType<typeof client.v2.customer>['property']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customer/{shortName}/property/{propertyID}/photos',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2CustomerShortNamePropertyPropertyIDPhotosQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  params2: Parameters<ReturnType<typeof client.v2.customer>['property']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNamePropertyPropertyIDPhotosQueryKey>
  >({
    queryKey: getV2CustomerShortNamePropertyPropertyIDPhotosQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .property(params2)
        .photos.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNamePropertyPropertyIDPhotos<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  params2: Parameters<ReturnType<typeof client.v2.customer>['property']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNamePropertyPropertyIDPhotosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNamePropertyPropertyIDPhotosQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNamePropertyPropertyIDPhotos<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  params2: Parameters<ReturnType<typeof client.v2.customer>['property']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNamePropertyPropertyIDPhotosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNamePropertyPropertyIDPhotosQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomerShortNameSessionQueryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['session']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/session', params, keyArgs] as const
}

export function getV2CustomerShortNameSessionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['session']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomerShortNameSessionQueryKey>
  >({
    queryKey: getV2CustomerShortNameSessionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customer(params)
        .session.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomerShortNameSession<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['session']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CustomerShortNameSessionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomerShortNameSession<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomerShortNameSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.customer>['session']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CustomerShortNameSessionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2CustomerShortNameSessionMutationKey() {
  return ['v2', '/v2/customer/{shortName}/session', 'POST'] as const
}

export function getPostV2CustomerShortNameSessionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.customer>['session']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.customer>['session']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomerShortNameSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customer(params).session.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomerShortNameSession<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.customer>['session']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.customer>['session']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CustomerShortNameSessionMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2CustomerShortNameSessionMutationKey() {
  return ['v2', '/v2/customer/{shortName}/session', 'DELETE'] as const
}

export function getDeleteV2CustomerShortNameSessionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.customer>['session']['delete']>[0]
      options: Parameters<ReturnType<typeof client.v2.customer>['session']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CustomerShortNameSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customer(params).session.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CustomerShortNameSession<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.customer>['session']['delete']>[0]
          options: Parameters<ReturnType<typeof client.v2.customer>['session']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2CustomerShortNameSessionMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2CustomerShortNameSessionCreatelandlordloginMutationKey() {
  return ['v2', '/v2/customer/{shortName}/session/createlandlordlogin', 'POST'] as const
}

export function getPostV2CustomerShortNameSessionCreatelandlordloginMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomerShortNameSessionCreatelandlordloginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customer(params)
        .session.createlandlordlogin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomerShortNameSessionCreatelandlordlogin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CustomerShortNameSessionCreatelandlordloginMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2CustomerShortNameSessionPasswordMutationKey() {
  return ['v2', '/v2/customer/{shortName}/session/password', 'PUT'] as const
}

export function getPutV2CustomerShortNameSessionPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['session']['password']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['password']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.customer>['session']['password']['put']>[0]
      options: Parameters<ReturnType<typeof client.v2.customer>['session']['password']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2CustomerShortNameSessionPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customer(params).session.password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2CustomerShortNameSessionPassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['session']['password']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['password']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.customer>['session']['password']['put']>[0]
          options: Parameters<
            ReturnType<typeof client.v2.customer>['session']['password']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2CustomerShortNameSessionPasswordMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2CustomerShortNameSessionResetpasswordMutationKey() {
  return ['v2', '/v2/customer/{shortName}/session/resetpassword', 'POST'] as const
}

export function getPostV2CustomerShortNameSessionResetpasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomerShortNameSessionResetpasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customer(params)
        .session.resetpassword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomerShortNameSessionResetpassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CustomerShortNameSessionResetpasswordMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
