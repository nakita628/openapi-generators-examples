import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getGetV2CustomerShortNameBranchBranchesKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/branch/branches', params, keyArgs] as const
}

export function useGetV2CustomerShortNameBranchBranches<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameBranchBranchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customer(params).branch.branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameBranchBranches<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameBranchBranchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customer(params).branch.branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNameBranchBranchesBranchIDKey(
  params: Parameters<typeof client.v2.customer>[0],
  params2: Parameters<ReturnType<typeof client.v2.customer>['branch']['branches']>[0],
) {
  return ['v2', '/v2/customer/{shortName}/branch/branches/{branchID}', params, params2] as const
}

export function useGetV2CustomerShortNameBranchBranchesBranchID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameBranchBranchesBranchIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .branch.branches(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameBranchBranchesBranchID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameBranchBranchesBranchIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['branch']['branches']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .branch.branches(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNameLandlordAccountingKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/accounting', params, keyArgs] as const
}

export function useGetV2CustomerShortNameLandlordAccounting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordAccountingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.accounting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameLandlordAccounting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordAccountingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['accounting']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.accounting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNameLandlordDocumentKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/document', params, keyArgs] as const
}

export function useGetV2CustomerShortNameLandlordDocument<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordDocumentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.document.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameLandlordDocument<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordDocumentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['document']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.document.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNameLandlordInventoryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/inventory', params, keyArgs] as const
}

export function useGetV2CustomerShortNameLandlordInventory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordInventoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.inventory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameLandlordInventory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordInventoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['inventory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.inventory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNameLandlordInvoiceKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/invoice', params, keyArgs] as const
}

export function useGetV2CustomerShortNameLandlordInvoice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordInvoiceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customer(params).landlord.invoice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameLandlordInvoice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordInvoiceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['invoice']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customer(params).landlord.invoice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNameLandlordLandlordcrmentriesKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<
    ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/landlordcrmentries', params, keyArgs] as const
}

export function useGetV2CustomerShortNameLandlordLandlordcrmentries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordLandlordcrmentriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.landlordcrmentries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameLandlordLandlordcrmentries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordLandlordcrmentriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['landlordcrmentries']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.landlordcrmentries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNameLandlordMaintenanceKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/maintenance', params, keyArgs] as const
}

export function useGetV2CustomerShortNameLandlordMaintenance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordMaintenanceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.maintenance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameLandlordMaintenance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordMaintenanceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['maintenance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.maintenance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNameLandlordProfitlossKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/profitloss', params, keyArgs] as const
}

export function useGetV2CustomerShortNameLandlordProfitloss<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordProfitlossKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.profitloss.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameLandlordProfitloss<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordProfitlossKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['profitloss']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.profitloss.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNameLandlordRentarrearsKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/rentarrears', params, keyArgs] as const
}

export function useGetV2CustomerShortNameLandlordRentarrears<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordRentarrearsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.rentarrears.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameLandlordRentarrears<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordRentarrearsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['rentarrears']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.rentarrears.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNameLandlordSasKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/sas', params, keyArgs] as const
}

export function useGetV2CustomerShortNameLandlordSas<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordSasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customer(params).landlord.sas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameLandlordSas<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordSasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['sas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customer(params).landlord.sas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNameLandlordSettingsKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/settings', params, keyArgs] as const
}

export function useGetV2CustomerShortNameLandlordSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameLandlordSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNameLandlordSummaryKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/summary', params, keyArgs] as const
}

export function useGetV2CustomerShortNameLandlordSummary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordSummaryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customer(params).landlord.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameLandlordSummary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordSummaryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customer(params).landlord.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNameLandlordTenancyKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/tenancy', params, keyArgs] as const
}

export function useGetV2CustomerShortNameLandlordTenancy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordTenancyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customer(params).landlord.tenancy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameLandlordTenancy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordTenancyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customer(params).landlord.tenancy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CustomerShortNameLandlordTenancyMaintenancePreferenceKey() {
  return ['v2', '/v2/customer/{shortName}/landlord/tenancy/maintenance/preference', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CustomerShortNameLandlordTenancyMaintenancePreferenceKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.tenancy.maintenance.preference.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CustomerShortNameLandlordTenancyagreementKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<
    ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/landlord/tenancyagreement', params, keyArgs] as const
}

export function useGetV2CustomerShortNameLandlordTenancyagreement<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordTenancyagreementKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.tenancyagreement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameLandlordTenancyagreement<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameLandlordTenancyagreementKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['landlord']['tenancyagreement']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .landlord.tenancyagreement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNamePhotoDownloadKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['photo']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/photo/download', params, keyArgs] as const
}

export function useGetV2CustomerShortNamePhotoDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['photo']['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNamePhotoDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customer(params).photo.download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNamePhotoDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['photo']['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNamePhotoDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['photo']['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customer(params).photo.download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNamePropertyPropertyIDPhotosKey(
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

export function useGetV2CustomerShortNamePropertyPropertyIDPhotos<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNamePropertyPropertyIDPhotosKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .property(params2)
          .photos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNamePropertyPropertyIDPhotos<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNamePropertyPropertyIDPhotosKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.customer>['property']>['photos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customer(params)
          .property(params2)
          .photos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomerShortNameSessionKey(
  params: Parameters<typeof client.v2.customer>[0],
  options: Parameters<ReturnType<typeof client.v2.customer>['session']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customer/{shortName}/session', params, keyArgs] as const
}

export function useGetV2CustomerShortNameSession<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['session']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameSessionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customer(params).session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomerShortNameSession<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.customer>['session']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomerShortNameSessionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customer(params).session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CustomerShortNameSessionKey() {
  return ['v2', '/v2/customer/{shortName}/session', 'POST'] as const
}

export function usePostV2CustomerShortNameSession<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.customer>['session']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.customer>['session']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CustomerShortNameSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.customer>['session']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.customer>['session']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.customer>['session']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.customer>['session']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.customer(params).session.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2CustomerShortNameSessionKey() {
  return ['v2', '/v2/customer/{shortName}/session', 'DELETE'] as const
}

export function useDeleteV2CustomerShortNameSession<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.customer>['session']['delete']>[0]
        options: Parameters<ReturnType<typeof client.v2.customer>['session']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2CustomerShortNameSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.customer>['session']['delete']>[0]
        options: Parameters<ReturnType<typeof client.v2.customer>['session']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.customer>['session']['delete']>[0]
            options: Parameters<ReturnType<typeof client.v2.customer>['session']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customer(params)
          .session.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2CustomerShortNameSessionCreatelandlordloginKey() {
  return ['v2', '/v2/customer/{shortName}/session/createlandlordlogin', 'POST'] as const
}

export function usePostV2CustomerShortNameSessionCreatelandlordlogin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CustomerShortNameSessionCreatelandlordloginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.customer>['session']['createlandlordlogin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customer(params)
          .session.createlandlordlogin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2CustomerShortNameSessionPasswordKey() {
  return ['v2', '/v2/customer/{shortName}/session/password', 'PUT'] as const
}

export function usePutV2CustomerShortNameSessionPassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['session']['password']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['password']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.customer>['session']['password']['put']>[0]
        options: Parameters<ReturnType<typeof client.v2.customer>['session']['password']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2CustomerShortNameSessionPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customer>['session']['password']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.customer>['session']['password']['put']>[0]
        options: Parameters<ReturnType<typeof client.v2.customer>['session']['password']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v2.customer>['session']['password']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.customer>['session']['password']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customer(params)
          .session.password.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2CustomerShortNameSessionResetpasswordKey() {
  return ['v2', '/v2/customer/{shortName}/session/resetpassword', 'POST'] as const
}

export function usePostV2CustomerShortNameSessionResetpassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CustomerShortNameSessionResetpasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.customer>['session']['resetpassword']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customer(params)
          .session.resetpassword.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
