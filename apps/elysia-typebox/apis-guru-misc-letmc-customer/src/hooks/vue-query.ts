import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getV2CustomerShortNameBranchBranchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/branch/branches', toValue(params), keyArgs] as const
}

export function getV2CustomerShortNameBranchBranchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomerShortNameBranchBranchesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .branch.branches.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameBranchBranchesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2CustomerShortNameBranchBranchesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .branch.branches.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomerShortNameBranchBranchesBranchIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']>[0]
  >,
) {
  return [
    'v2',
    '/v2/customer/{shortName}/branch/branches/{branchID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2CustomerShortNameBranchBranchesBranchIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2CustomerShortNameBranchBranchesBranchIDQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .branch.branches(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameBranchBranchesBranchIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomerShortNameBranchBranchesBranchIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .branch.branches(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordAccountingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/accounting', toValue(params), keyArgs] as const
}

export function getV2CustomerShortNameLandlordAccountingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomerShortNameLandlordAccountingQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .landlord.accounting.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameLandlordAccountingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomerShortNameLandlordAccountingQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .landlord.accounting.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordDocumentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/document', toValue(params), keyArgs] as const
}

export function getV2CustomerShortNameLandlordDocumentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomerShortNameLandlordDocumentQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .landlord.document.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameLandlordDocumentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomerShortNameLandlordDocumentQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .landlord.document.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordInventoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/inventory', toValue(params), keyArgs] as const
}

export function getV2CustomerShortNameLandlordInventoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomerShortNameLandlordInventoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .landlord.inventory.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameLandlordInventoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomerShortNameLandlordInventoryQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .landlord.inventory.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordInvoiceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/invoice', toValue(params), keyArgs] as const
}

export function getV2CustomerShortNameLandlordInvoiceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomerShortNameLandlordInvoiceQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .landlord.invoice.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameLandlordInvoiceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomerShortNameLandlordInvoiceQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .landlord.invoice.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordLandlordcrmentriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<
    ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customer/{shortName}/landlord/landlordcrmentries',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2CustomerShortNameLandlordLandlordcrmentriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<
    ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CustomerShortNameLandlordLandlordcrmentriesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .landlord.landlordcrmentries.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameLandlordLandlordcrmentriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomerShortNameLandlordLandlordcrmentriesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .landlord.landlordcrmentries.get({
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

export function getV2CustomerShortNameLandlordMaintenanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/maintenance', toValue(params), keyArgs] as const
}

export function getV2CustomerShortNameLandlordMaintenanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomerShortNameLandlordMaintenanceQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .landlord.maintenance.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameLandlordMaintenanceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomerShortNameLandlordMaintenanceQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .landlord.maintenance.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordProfitlossQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/profitloss', toValue(params), keyArgs] as const
}

export function getV2CustomerShortNameLandlordProfitlossQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomerShortNameLandlordProfitlossQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .landlord.profitloss.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameLandlordProfitlossQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomerShortNameLandlordProfitlossQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .landlord.profitloss.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordRentarrearsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/rentarrears', toValue(params), keyArgs] as const
}

export function getV2CustomerShortNameLandlordRentarrearsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomerShortNameLandlordRentarrearsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .landlord.rentarrears.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameLandlordRentarrearsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomerShortNameLandlordRentarrearsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .landlord.rentarrears.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordSasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/sas', toValue(params), keyArgs] as const
}

export function getV2CustomerShortNameLandlordSasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomerShortNameLandlordSasQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .landlord.sas.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameLandlordSasQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2CustomerShortNameLandlordSasQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .landlord.sas.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/settings', toValue(params), keyArgs] as const
}

export function getV2CustomerShortNameLandlordSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomerShortNameLandlordSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .landlord.settings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameLandlordSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomerShortNameLandlordSettingsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .landlord.settings.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordSummaryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/summary', toValue(params), keyArgs] as const
}

export function getV2CustomerShortNameLandlordSummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomerShortNameLandlordSummaryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .landlord.summary.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameLandlordSummaryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomerShortNameLandlordSummaryQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .landlord.summary.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomerShortNameLandlordTenancyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/tenancy', toValue(params), keyArgs] as const
}

export function getV2CustomerShortNameLandlordTenancyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomerShortNameLandlordTenancyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .landlord.tenancy.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameLandlordTenancyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomerShortNameLandlordTenancyQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .landlord.tenancy.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>) {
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
        .customer(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<
    ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customer/{shortName}/landlord/tenancyagreement',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2CustomerShortNameLandlordTenancyagreementQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<
    ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CustomerShortNameLandlordTenancyagreementQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .landlord.tenancyagreement.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameLandlordTenancyagreementQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomerShortNameLandlordTenancyagreementQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .landlord.tenancyagreement.get({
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

export function getV2CustomerShortNamePhotoDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['photo']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/photo/download', toValue(params), keyArgs] as const
}

export function getV2CustomerShortNamePhotoDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['photo']['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomerShortNamePhotoDownloadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .photo.download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNamePhotoDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2CustomerShortNamePhotoDownloadQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .photo.download.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomerShortNamePropertyPropertyIDPhotosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customer>['property']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customer/{shortName}/property/{propertyID}/photos',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2CustomerShortNamePropertyPropertyIDPhotosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customer>['property']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CustomerShortNamePropertyPropertyIDPhotosQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .property(toValue(params2))
        .photos.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customer>['property']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNamePropertyPropertyIDPhotosQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomerShortNamePropertyPropertyIDPhotosQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .property(toValue(params2))
          .photos.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomerShortNameSessionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['session']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/session', toValue(params), keyArgs] as const
}

export function getV2CustomerShortNameSessionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: Parameters<ReturnType<typeof client.v2.customer>['session']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomerShortNameSessionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customer(toValue(params))
        .session.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomerShortNameSessionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2CustomerShortNameSessionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customer(toValue(params))
          .session.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>) {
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
      const { data, error } = await client.v2.customer(toValue(params)).session.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>) {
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
      const { data, error } = await client.v2
        .customer(toValue(params))
        .session.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>) {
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
        .customer(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>) {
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
      const { data, error } = await client.v2
        .customer(toValue(params))
        .session.password.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customer>['session']['password']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v2.customer>['session']['password']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.customer>['session']['password']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>) {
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
        .customer(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
