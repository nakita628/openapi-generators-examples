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

export function getBusinessNamesKey() {
  return ['business-names'] as const
}

export function getClassificationsKey() {
  return ['classifications'] as const
}

export function getIndividualsKey() {
  return ['individuals'] as const
}

export function getLicensesKey() {
  return ['licenses'] as const
}

export function getOrganisationsKey() {
  return ['organisations'] as const
}

export function getBusinessNamesQueryKey() {
  return ['business-names', '/business-names'] as const
}

export function getBusinessNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-names']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['business-names']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['business-names']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessNamesQueryKey>
  >({
    queryKey: getBusinessNamesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['business-names'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessNames<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-names']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['business-names']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['business-names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBusinessNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBusinessNames<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-names']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['business-names']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['business-names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBusinessNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getClassificationsAddressTypesQueryKey() {
  return ['classifications', '/classifications/address-types'] as const
}

export function getClassificationsAddressTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.classifications)['address-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationsAddressTypesQueryKey>
  >({
    queryKey: getClassificationsAddressTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classifications['address-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationsAddressTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsAddressTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['address-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassificationsAddressTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassificationsAddressTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsAddressTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['address-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassificationsAddressTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClassificationsBusinessNameLifecycleStatesQueryKey() {
  return ['classifications', '/classifications/business-name-lifecycle-states'] as const
}

export function getClassificationsBusinessNameLifecycleStatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client.classifications)['business-name-lifecycle-states']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationsBusinessNameLifecycleStatesQueryKey>
  >({
    queryKey: getClassificationsBusinessNameLifecycleStatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classifications['business-name-lifecycle-states'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationsBusinessNameLifecycleStates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsBusinessNameLifecycleStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.classifications)['business-name-lifecycle-states']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassificationsBusinessNameLifecycleStatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassificationsBusinessNameLifecycleStates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsBusinessNameLifecycleStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.classifications)['business-name-lifecycle-states']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassificationsBusinessNameLifecycleStatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClassificationsElectronicAddressTypesQueryKey() {
  return ['classifications', '/classifications/electronic-address-types'] as const
}

export function getClassificationsElectronicAddressTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['electronic-address-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['electronic-address-types']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.classifications)['electronic-address-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['electronic-address-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationsElectronicAddressTypesQueryKey>
  >({
    queryKey: getClassificationsElectronicAddressTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classifications['electronic-address-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationsElectronicAddressTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['electronic-address-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['electronic-address-types']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['electronic-address-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsElectronicAddressTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['electronic-address-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassificationsElectronicAddressTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassificationsElectronicAddressTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['electronic-address-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['electronic-address-types']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['electronic-address-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsElectronicAddressTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['electronic-address-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassificationsElectronicAddressTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClassificationsGendersQueryKey() {
  return ['classifications', '/classifications/genders'] as const
}

export function getClassificationsGendersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.classifications.genders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.genders.get>>['error'], null>,
>(options?: Parameters<typeof client.classifications.genders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.classifications.genders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationsGendersQueryKey>
  >({
    queryKey: getClassificationsGendersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classifications.genders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationsGenders<
  TData = Extract<
    Awaited<ReturnType<typeof client.classifications.genders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.genders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.classifications.genders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsGendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classifications.genders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClassificationsGendersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClassificationsGenders<
  TData = Extract<
    Awaited<ReturnType<typeof client.classifications.genders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.genders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.classifications.genders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsGendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classifications.genders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClassificationsGendersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getClassificationsLegalEntityTypesQueryKey() {
  return ['classifications', '/classifications/legal-entity-types'] as const
}

export function getClassificationsLegalEntityTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.classifications)['legal-entity-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationsLegalEntityTypesQueryKey>
  >({
    queryKey: getClassificationsLegalEntityTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classifications['legal-entity-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationsLegalEntityTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsLegalEntityTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['legal-entity-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassificationsLegalEntityTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassificationsLegalEntityTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsLegalEntityTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['legal-entity-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassificationsLegalEntityTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClassificationsLicenseLifecycleStatesQueryKey() {
  return ['classifications', '/classifications/license-lifecycle-states'] as const
}

export function getClassificationsLicenseLifecycleStatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.classifications)['license-lifecycle-states']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationsLicenseLifecycleStatesQueryKey>
  >({
    queryKey: getClassificationsLicenseLifecycleStatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classifications['license-lifecycle-states'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationsLicenseLifecycleStates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsLicenseLifecycleStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['license-lifecycle-states']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassificationsLicenseLifecycleStatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassificationsLicenseLifecycleStates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsLicenseLifecycleStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['license-lifecycle-states']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassificationsLicenseLifecycleStatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClassificationsLicenseTypesQueryKey() {
  return ['classifications', '/classifications/license-types'] as const
}

export function getClassificationsLicenseTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.classifications)['license-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationsLicenseTypesQueryKey>
  >({
    queryKey: getClassificationsLicenseTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classifications['license-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationsLicenseTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsLicenseTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['license-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassificationsLicenseTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassificationsLicenseTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsLicenseTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['license-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassificationsLicenseTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClassificationsNameDirectionsQueryKey() {
  return ['classifications', '/classifications/name-directions'] as const
}

export function getClassificationsNameDirectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.classifications)['name-directions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationsNameDirectionsQueryKey>
  >({
    queryKey: getClassificationsNameDirectionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classifications['name-directions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationsNameDirections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsNameDirectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['name-directions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassificationsNameDirectionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassificationsNameDirections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsNameDirectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['name-directions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassificationsNameDirectionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClassificationsNamePrefixesQueryKey() {
  return ['classifications', '/classifications/name-prefixes'] as const
}

export function getClassificationsNamePrefixesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.classifications)['name-prefixes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationsNamePrefixesQueryKey>
  >({
    queryKey: getClassificationsNamePrefixesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classifications['name-prefixes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationsNamePrefixes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsNamePrefixesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['name-prefixes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassificationsNamePrefixesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassificationsNamePrefixes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsNamePrefixesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['name-prefixes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassificationsNamePrefixesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClassificationsNameTypesQueryKey() {
  return ['classifications', '/classifications/name-types'] as const
}

export function getClassificationsNameTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.classifications)['name-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationsNameTypesQueryKey>
  >({
    queryKey: getClassificationsNameTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classifications['name-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationsNameTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsNameTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['name-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClassificationsNameTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClassificationsNameTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsNameTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['name-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClassificationsNameTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getClassificationsRegisteredIdentifierTypesQueryKey() {
  return ['classifications', '/classifications/registered-identifier-types'] as const
}

export function getClassificationsRegisteredIdentifierTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.classifications)['registered-identifier-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationsRegisteredIdentifierTypesQueryKey>
  >({
    queryKey: getClassificationsRegisteredIdentifierTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classifications['registered-identifier-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationsRegisteredIdentifierTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsRegisteredIdentifierTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['registered-identifier-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassificationsRegisteredIdentifierTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassificationsRegisteredIdentifierTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsRegisteredIdentifierTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['registered-identifier-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassificationsRegisteredIdentifierTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClassificationsRolesQueryKey() {
  return ['classifications', '/classifications/roles'] as const
}

export function getClassificationsRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.classifications.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.classifications.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.classifications.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationsRolesQueryKey>
  >({
    queryKey: getClassificationsRolesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classifications.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationsRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.classifications.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.classifications.roles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classifications.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClassificationsRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClassificationsRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.classifications.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.classifications.roles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classifications.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClassificationsRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIndividualsQueryKey(options: Parameters<typeof client.individuals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['individuals', '/individuals', keyArgs] as const
}

export function getIndividualsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.individuals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.individuals.get>>['error'], null>,
>(options: Parameters<typeof client.individuals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.individuals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndividualsQueryKey>
  >({
    queryKey: getIndividualsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.individuals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndividuals<
  TData = Extract<Awaited<ReturnType<typeof client.individuals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.individuals.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.individuals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.individuals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getIndividualsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndividuals<
  TData = Extract<Awaited<ReturnType<typeof client.individuals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.individuals.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.individuals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.individuals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getIndividualsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIndividualsMutationKey() {
  return ['individuals', '/individuals', 'POST'] as const
}

export function getPostIndividualsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.individuals.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.individuals.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.individuals.post>[0]
      options: Parameters<typeof client.individuals.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndividualsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.individuals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndividuals<
  TError = Exclude<Awaited<ReturnType<typeof client.individuals.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.individuals.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.individuals.post>[0]
          options: Parameters<typeof client.individuals.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndividualsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndividualsPartyIdQueryKey(params: Parameters<typeof client.individuals>[0]) {
  return ['individuals', '/individuals/{partyId}', params] as const
}

export function getIndividualsPartyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: Parameters<ReturnType<typeof client.individuals>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndividualsPartyIdQueryKey>
  >({
    queryKey: getIndividualsPartyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .individuals(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndividualsPartyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndividualsPartyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndividualsPartyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndividualsPartyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutIndividualsPartyIdMutationKey() {
  return ['individuals', '/individuals/{partyId}', 'PUT'] as const
}

export function getPutIndividualsPartyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.individuals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.individuals>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.individuals>['put']>[0]
      options?: Parameters<ReturnType<typeof client.individuals>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndividualsPartyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.individuals(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndividualsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.individuals>['put']>[0]
          options?: Parameters<ReturnType<typeof client.individuals>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIndividualsPartyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndividualsPartyIdMutationKey() {
  return ['individuals', '/individuals/{partyId}', 'DELETE'] as const
}

export function getDeleteIndividualsPartyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.individuals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.individuals>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.individuals>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.individuals>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndividualsPartyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.individuals(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndividualsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.individuals>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.individuals>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndividualsPartyIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndividualsPartyIdAddressesQueryKey(
  params: Parameters<typeof client.individuals>[0],
) {
  return ['individuals', '/individuals/{partyId}/addresses', params] as const
}

export function getIndividualsPartyIdAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: Parameters<ReturnType<typeof client.individuals>['addresses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndividualsPartyIdAddressesQueryKey>
  >({
    queryKey: getIndividualsPartyIdAddressesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .individuals(params)
        .addresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndividualsPartyIdAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndividualsPartyIdAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndividualsPartyIdAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndividualsPartyIdAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIndividualsPartyIdAddressesMutationKey() {
  return ['individuals', '/individuals/{partyId}/addresses', 'POST'] as const
}

export function getPostIndividualsPartyIdAddressesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.individuals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.individuals>['addresses']['post']>[0]
      options?: Parameters<ReturnType<typeof client.individuals>['addresses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndividualsPartyIdAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.individuals(params).addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndividualsPartyIdAddresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.individuals>['addresses']['post']>[0]
          options?: Parameters<ReturnType<typeof client.individuals>['addresses']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndividualsPartyIdAddressesMutationOptions<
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

export function getIndividualsPartyIdAddressesAddressIdQueryKey(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['addresses']>[0],
) {
  return ['individuals', '/individuals/{partyId}/addresses/{addressId}', params, params2] as const
}

export function getIndividualsPartyIdAddressesAddressIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['addresses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndividualsPartyIdAddressesAddressIdQueryKey>
  >({
    queryKey: getIndividualsPartyIdAddressesAddressIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .individuals(params)
        .addresses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndividualsPartyIdAddressesAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['addresses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdAddressesAddressIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndividualsPartyIdAddressesAddressIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndividualsPartyIdAddressesAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['addresses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdAddressesAddressIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndividualsPartyIdAddressesAddressIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndividualsPartyIdAddressesAddressIdMutationKey() {
  return ['individuals', '/individuals/{partyId}/addresses/{addressId}', 'PUT'] as const
}

export function getPutIndividualsPartyIdAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['addresses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndividualsPartyIdAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.individuals(params).addresses(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndividualsPartyIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['addresses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']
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
  const mutationDefaults = getPutIndividualsPartyIdAddressesAddressIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndividualsPartyIdAddressesAddressIdMutationKey() {
  return ['individuals', '/individuals/{partyId}/addresses/{addressId}', 'DELETE'] as const
}

export function getDeleteIndividualsPartyIdAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['addresses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndividualsPartyIdAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .individuals(params)
        .addresses(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndividualsPartyIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['addresses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']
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
  const mutationDefaults = getDeleteIndividualsPartyIdAddressesAddressIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndividualsPartyIdBusinessNamesQueryKey(
  params: Parameters<typeof client.individuals>[0],
) {
  return ['individuals', '/individuals/{partyId}/business-names', params] as const
}

export function getIndividualsPartyIdBusinessNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: Parameters<ReturnType<typeof client.individuals>['business-names']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndividualsPartyIdBusinessNamesQueryKey>
  >({
    queryKey: getIndividualsPartyIdBusinessNamesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .individuals(params)
        ['business-names'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndividualsPartyIdBusinessNames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdBusinessNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['business-names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndividualsPartyIdBusinessNamesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndividualsPartyIdBusinessNames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdBusinessNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['business-names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndividualsPartyIdBusinessNamesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIndividualsPartyIdBusinessNamesMutationKey() {
  return ['individuals', '/individuals/{partyId}/business-names', 'POST'] as const
}

export function getPostIndividualsPartyIdBusinessNamesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.individuals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.individuals>['business-names']['post']>[0]
      options?: Parameters<ReturnType<typeof client.individuals>['business-names']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndividualsPartyIdBusinessNamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.individuals(params)['business-names'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndividualsPartyIdBusinessNames<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.individuals>['business-names']['post']>[0]
          options?: Parameters<ReturnType<typeof client.individuals>['business-names']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndividualsPartyIdBusinessNamesMutationOptions<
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

export function getIndividualsPartyIdBusinessNamesProductIdQueryKey(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['business-names']>[0],
) {
  return [
    'individuals',
    '/individuals/{partyId}/business-names/{productId}',
    params,
    params2,
  ] as const
}

export function getIndividualsPartyIdBusinessNamesProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['business-names']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndividualsPartyIdBusinessNamesProductIdQueryKey>
  >({
    queryKey: getIndividualsPartyIdBusinessNamesProductIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .individuals(params)
        ['business-names'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndividualsPartyIdBusinessNamesProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['business-names']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdBusinessNamesProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndividualsPartyIdBusinessNamesProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndividualsPartyIdBusinessNamesProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['business-names']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdBusinessNamesProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndividualsPartyIdBusinessNamesProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndividualsPartyIdBusinessNamesProductIdMutationKey() {
  return ['individuals', '/individuals/{partyId}/business-names/{productId}', 'PUT'] as const
}

export function getPutIndividualsPartyIdBusinessNamesProductIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['business-names']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndividualsPartyIdBusinessNamesProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .individuals(params)
        ['business-names'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndividualsPartyIdBusinessNamesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['business-names']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']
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
  const mutationDefaults = getPutIndividualsPartyIdBusinessNamesProductIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndividualsPartyIdBusinessNamesProductIdMutationKey() {
  return ['individuals', '/individuals/{partyId}/business-names/{productId}', 'DELETE'] as const
}

export function getDeleteIndividualsPartyIdBusinessNamesProductIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['business-names']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndividualsPartyIdBusinessNamesProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .individuals(params)
        ['business-names'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndividualsPartyIdBusinessNamesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['business-names']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']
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
  const mutationDefaults = getDeleteIndividualsPartyIdBusinessNamesProductIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndividualsPartyIdElectronicAddressesQueryKey(
  params: Parameters<typeof client.individuals>[0],
) {
  return ['individuals', '/individuals/{partyId}/electronic-addresses', params] as const
}

export function getIndividualsPartyIdElectronicAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndividualsPartyIdElectronicAddressesQueryKey>
  >({
    queryKey: getIndividualsPartyIdElectronicAddressesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .individuals(params)
        ['electronic-addresses'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndividualsPartyIdElectronicAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdElectronicAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndividualsPartyIdElectronicAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndividualsPartyIdElectronicAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdElectronicAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndividualsPartyIdElectronicAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIndividualsPartyIdElectronicAddressesMutationKey() {
  return ['individuals', '/individuals/{partyId}/electronic-addresses', 'POST'] as const
}

export function getPostIndividualsPartyIdElectronicAddressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.individuals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']['post']>[0]
      options?: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndividualsPartyIdElectronicAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .individuals(params)
        ['electronic-addresses'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndividualsPartyIdElectronicAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.individuals>['electronic-addresses']['post']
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
  const mutationDefaults = getPostIndividualsPartyIdElectronicAddressesMutationOptions<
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

export function getIndividualsPartyIdElectronicAddressesAddressIdQueryKey(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0],
) {
  return [
    'individuals',
    '/individuals/{partyId}/electronic-addresses/{addressId}',
    params,
    params2,
  ] as const
}

export function getIndividualsPartyIdElectronicAddressesAddressIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndividualsPartyIdElectronicAddressesAddressIdQueryKey>
  >({
    queryKey: getIndividualsPartyIdElectronicAddressesAddressIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .individuals(params)
        ['electronic-addresses'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndividualsPartyIdElectronicAddressesAddressId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdElectronicAddressesAddressIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndividualsPartyIdElectronicAddressesAddressIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndividualsPartyIdElectronicAddressesAddressId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdElectronicAddressesAddressIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndividualsPartyIdElectronicAddressesAddressIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndividualsPartyIdElectronicAddressesAddressIdMutationKey() {
  return ['individuals', '/individuals/{partyId}/electronic-addresses/{addressId}', 'PUT'] as const
}

export function getPutIndividualsPartyIdElectronicAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndividualsPartyIdElectronicAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .individuals(params)
        ['electronic-addresses'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndividualsPartyIdElectronicAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']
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
  const mutationDefaults = getPutIndividualsPartyIdElectronicAddressesAddressIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndividualsPartyIdElectronicAddressesAddressIdMutationKey() {
  return [
    'individuals',
    '/individuals/{partyId}/electronic-addresses/{addressId}',
    'DELETE',
  ] as const
}

export function getDeleteIndividualsPartyIdElectronicAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndividualsPartyIdElectronicAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .individuals(params)
        ['electronic-addresses'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndividualsPartyIdElectronicAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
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
  const mutationDefaults = getDeleteIndividualsPartyIdElectronicAddressesAddressIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndividualsPartyIdLicensesQueryKey(
  params: Parameters<typeof client.individuals>[0],
) {
  return ['individuals', '/individuals/{partyId}/licenses', params] as const
}

export function getIndividualsPartyIdLicensesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: Parameters<ReturnType<typeof client.individuals>['licenses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndividualsPartyIdLicensesQueryKey>
  >({
    queryKey: getIndividualsPartyIdLicensesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .individuals(params)
        .licenses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndividualsPartyIdLicenses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['licenses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndividualsPartyIdLicensesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndividualsPartyIdLicenses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['licenses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndividualsPartyIdLicensesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIndividualsPartyIdLicensesMutationKey() {
  return ['individuals', '/individuals/{partyId}/licenses', 'POST'] as const
}

export function getPostIndividualsPartyIdLicensesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.individuals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.individuals>['licenses']['post']>[0]
      options?: Parameters<ReturnType<typeof client.individuals>['licenses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndividualsPartyIdLicensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.individuals(params).licenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndividualsPartyIdLicenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.individuals>['licenses']['post']>[0]
          options?: Parameters<ReturnType<typeof client.individuals>['licenses']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndividualsPartyIdLicensesMutationOptions<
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

export function getIndividualsPartyIdLicensesProductIdQueryKey(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['licenses']>[0],
) {
  return ['individuals', '/individuals/{partyId}/licenses/{productId}', params, params2] as const
}

export function getIndividualsPartyIdLicensesProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['licenses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndividualsPartyIdLicensesProductIdQueryKey>
  >({
    queryKey: getIndividualsPartyIdLicensesProductIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .individuals(params)
        .licenses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndividualsPartyIdLicensesProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['licenses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdLicensesProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndividualsPartyIdLicensesProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndividualsPartyIdLicensesProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['licenses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdLicensesProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndividualsPartyIdLicensesProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndividualsPartyIdLicensesProductIdMutationKey() {
  return ['individuals', '/individuals/{partyId}/licenses/{productId}', 'PUT'] as const
}

export function getPutIndividualsPartyIdLicensesProductIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['licenses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndividualsPartyIdLicensesProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.individuals(params).licenses(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndividualsPartyIdLicensesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['licenses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']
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
  const mutationDefaults = getPutIndividualsPartyIdLicensesProductIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndividualsPartyIdLicensesProductIdMutationKey() {
  return ['individuals', '/individuals/{partyId}/licenses/{productId}', 'DELETE'] as const
}

export function getDeleteIndividualsPartyIdLicensesProductIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['licenses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndividualsPartyIdLicensesProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .individuals(params)
        .licenses(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndividualsPartyIdLicensesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['licenses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']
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
  const mutationDefaults = getDeleteIndividualsPartyIdLicensesProductIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndividualsPartyIdRolesQueryKey(
  params: Parameters<typeof client.individuals>[0],
) {
  return ['individuals', '/individuals/{partyId}/roles', params] as const
}

export function getIndividualsPartyIdRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: Parameters<ReturnType<typeof client.individuals>['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndividualsPartyIdRolesQueryKey>
  >({
    queryKey: getIndividualsPartyIdRolesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .individuals(params)
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndividualsPartyIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndividualsPartyIdRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndividualsPartyIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndividualsPartyIdRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIndividualsPartyIdRolesMutationKey() {
  return ['individuals', '/individuals/{partyId}/roles', 'POST'] as const
}

export function getPostIndividualsPartyIdRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.individuals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.individuals>['roles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.individuals>['roles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndividualsPartyIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.individuals(params).roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndividualsPartyIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.individuals>['roles']['post']>[0]
          options?: Parameters<ReturnType<typeof client.individuals>['roles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndividualsPartyIdRolesMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndividualsPartyIdRolesRoleIdQueryKey(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['roles']>[0],
) {
  return ['individuals', '/individuals/{partyId}/roles/{roleId}', params, params2] as const
}

export function getIndividualsPartyIdRolesRoleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['roles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndividualsPartyIdRolesRoleIdQueryKey>
  >({
    queryKey: getIndividualsPartyIdRolesRoleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .individuals(params)
        .roles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndividualsPartyIdRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['roles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndividualsPartyIdRolesRoleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndividualsPartyIdRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['roles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndividualsPartyIdRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndividualsPartyIdRolesRoleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndividualsPartyIdRolesRoleIdMutationKey() {
  return ['individuals', '/individuals/{partyId}/roles/{roleId}', 'PUT'] as const
}

export function getPutIndividualsPartyIdRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndividualsPartyIdRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.individuals(params).roles(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndividualsPartyIdRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIndividualsPartyIdRolesRoleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndividualsPartyIdRolesRoleIdMutationKey() {
  return ['individuals', '/individuals/{partyId}/roles/{roleId}', 'DELETE'] as const
}

export function getDeleteIndividualsPartyIdRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndividualsPartyIdRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.individuals(params).roles(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndividualsPartyIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']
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
  const mutationDefaults = getDeleteIndividualsPartyIdRolesRoleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLicensesQueryKey() {
  return ['licenses', '/licenses'] as const
}

export function getLicensesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(options: Parameters<typeof client.licenses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLicensesQueryKey>
  >({
    queryKey: getLicensesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.licenses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLicenses<
  TData = Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLicenses<
  TData = Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrganisationsQueryKey(options: Parameters<typeof client.organisations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organisations', '/organisations', keyArgs] as const
}

export function getOrganisationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(options: Parameters<typeof client.organisations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsQueryKey>
  >({
    queryKey: getOrganisationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organisations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganisations<
  TData = Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.organisations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOrganisationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganisations<
  TData = Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.organisations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOrganisationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrganisationsMutationKey() {
  return ['organisations', '/organisations', 'POST'] as const
}

export function getPostOrganisationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organisations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organisations.post>[0]
      options: Parameters<typeof client.organisations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisations<
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.organisations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.organisations.post>[0]
          options: Parameters<typeof client.organisations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganisationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganisationsPartyIdQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{partyId}', params] as const
}

export function getOrganisationsPartyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsPartyIdQueryKey>
  >({
    queryKey: getOrganisationsPartyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganisationsPartyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganisationsPartyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganisationsPartyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganisationsPartyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganisationsPartyIdMutationKey() {
  return ['organisations', '/organisations/{partyId}', 'PUT'] as const
}

export function getPutOrganisationsPartyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsPartyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organisations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.organisations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrganisationsPartyIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganisationsPartyIdMutationKey() {
  return ['organisations', '/organisations/{partyId}', 'DELETE'] as const
}

export function getDeleteOrganisationsPartyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organisations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsPartyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organisations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.organisations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrganisationsPartyIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganisationsPartyIdAddressesQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{partyId}/addresses', params] as const
}

export function getOrganisationsPartyIdAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['addresses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsPartyIdAddressesQueryKey>
  >({
    queryKey: getOrganisationsPartyIdAddressesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganisationsPartyIdAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganisationsPartyIdAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganisationsPartyIdAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganisationsPartyIdAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganisationsPartyIdAddressesMutationKey() {
  return ['organisations', '/organisations/{partyId}/addresses', 'POST'] as const
}

export function getPostOrganisationsPartyIdAddressesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['addresses']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['addresses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsPartyIdAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsPartyIdAddresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organisations>['addresses']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organisations>['addresses']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganisationsPartyIdAddressesMutationOptions<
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

export function getOrganisationsPartyIdAddressesAddressIdQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addresses']>[0],
) {
  return [
    'organisations',
    '/organisations/{partyId}/addresses/{addressId}',
    params,
    params2,
  ] as const
}

export function getOrganisationsPartyIdAddressesAddressIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addresses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsPartyIdAddressesAddressIdQueryKey>
  >({
    queryKey: getOrganisationsPartyIdAddressesAddressIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addresses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganisationsPartyIdAddressesAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addresses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdAddressesAddressIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganisationsPartyIdAddressesAddressIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganisationsPartyIdAddressesAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addresses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdAddressesAddressIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganisationsPartyIdAddressesAddressIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganisationsPartyIdAddressesAddressIdMutationKey() {
  return ['organisations', '/organisations/{partyId}/addresses/{addressId}', 'PUT'] as const
}

export function getPutOrganisationsPartyIdAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addresses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsPartyIdAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addresses(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsPartyIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addresses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']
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
  const mutationDefaults = getPutOrganisationsPartyIdAddressesAddressIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganisationsPartyIdAddressesAddressIdMutationKey() {
  return ['organisations', '/organisations/{partyId}/addresses/{addressId}', 'DELETE'] as const
}

export function getDeleteOrganisationsPartyIdAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addresses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsPartyIdAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addresses(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsPartyIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addresses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']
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
  const mutationDefaults = getDeleteOrganisationsPartyIdAddressesAddressIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganisationsPartyIdBusinessNamesQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{partyId}/business-names', params] as const
}

export function getOrganisationsPartyIdBusinessNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['business-names']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsPartyIdBusinessNamesQueryKey>
  >({
    queryKey: getOrganisationsPartyIdBusinessNamesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        ['business-names'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganisationsPartyIdBusinessNames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdBusinessNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['business-names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganisationsPartyIdBusinessNamesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganisationsPartyIdBusinessNames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdBusinessNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['business-names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganisationsPartyIdBusinessNamesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganisationsPartyIdBusinessNamesMutationKey() {
  return ['organisations', '/organisations/{partyId}/business-names', 'POST'] as const
}

export function getPostOrganisationsPartyIdBusinessNamesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['business-names']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['business-names']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsPartyIdBusinessNamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        ['business-names'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsPartyIdBusinessNames<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organisations>['business-names']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organisations>['business-names']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganisationsPartyIdBusinessNamesMutationOptions<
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

export function getOrganisationsPartyIdBusinessNamesProductIdQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['business-names']>[0],
) {
  return [
    'organisations',
    '/organisations/{partyId}/business-names/{productId}',
    params,
    params2,
  ] as const
}

export function getOrganisationsPartyIdBusinessNamesProductIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['business-names']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsPartyIdBusinessNamesProductIdQueryKey>
  >({
    queryKey: getOrganisationsPartyIdBusinessNamesProductIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        ['business-names'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganisationsPartyIdBusinessNamesProductId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['business-names']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdBusinessNamesProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganisationsPartyIdBusinessNamesProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganisationsPartyIdBusinessNamesProductId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['business-names']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdBusinessNamesProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganisationsPartyIdBusinessNamesProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganisationsPartyIdBusinessNamesProductIdMutationKey() {
  return ['organisations', '/organisations/{partyId}/business-names/{productId}', 'PUT'] as const
}

export function getPutOrganisationsPartyIdBusinessNamesProductIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['business-names']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsPartyIdBusinessNamesProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        ['business-names'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsPartyIdBusinessNamesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['business-names']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']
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
  const mutationDefaults = getPutOrganisationsPartyIdBusinessNamesProductIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganisationsPartyIdBusinessNamesProductIdMutationKey() {
  return ['organisations', '/organisations/{partyId}/business-names/{productId}', 'DELETE'] as const
}

export function getDeleteOrganisationsPartyIdBusinessNamesProductIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['business-names']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsPartyIdBusinessNamesProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        ['business-names'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsPartyIdBusinessNamesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['business-names']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']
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
  const mutationDefaults = getDeleteOrganisationsPartyIdBusinessNamesProductIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganisationsPartyIdElectronicAddressesQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{partyId}/electronic-addresses', params] as const
}

export function getOrganisationsPartyIdElectronicAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsPartyIdElectronicAddressesQueryKey>
  >({
    queryKey: getOrganisationsPartyIdElectronicAddressesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        ['electronic-addresses'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganisationsPartyIdElectronicAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdElectronicAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganisationsPartyIdElectronicAddressesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganisationsPartyIdElectronicAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdElectronicAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganisationsPartyIdElectronicAddressesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganisationsPartyIdElectronicAddressesMutationKey() {
  return ['organisations', '/organisations/{partyId}/electronic-addresses', 'POST'] as const
}

export function getPostOrganisationsPartyIdElectronicAddressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organisations>['electronic-addresses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsPartyIdElectronicAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        ['electronic-addresses'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsPartyIdElectronicAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.organisations>['electronic-addresses']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.organisations>['electronic-addresses']['post']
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
  const mutationDefaults = getPostOrganisationsPartyIdElectronicAddressesMutationOptions<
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

export function getOrganisationsPartyIdElectronicAddressesAddressIdQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0],
) {
  return [
    'organisations',
    '/organisations/{partyId}/electronic-addresses/{addressId}',
    params,
    params2,
  ] as const
}

export function getOrganisationsPartyIdElectronicAddressesAddressIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsPartyIdElectronicAddressesAddressIdQueryKey>
  >({
    queryKey: getOrganisationsPartyIdElectronicAddressesAddressIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        ['electronic-addresses'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganisationsPartyIdElectronicAddressesAddressId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdElectronicAddressesAddressIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganisationsPartyIdElectronicAddressesAddressIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganisationsPartyIdElectronicAddressesAddressId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdElectronicAddressesAddressIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganisationsPartyIdElectronicAddressesAddressIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganisationsPartyIdElectronicAddressesAddressIdMutationKey() {
  return [
    'organisations',
    '/organisations/{partyId}/electronic-addresses/{addressId}',
    'PUT',
  ] as const
}

export function getPutOrganisationsPartyIdElectronicAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsPartyIdElectronicAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        ['electronic-addresses'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsPartyIdElectronicAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']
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
  const mutationDefaults = getPutOrganisationsPartyIdElectronicAddressesAddressIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganisationsPartyIdElectronicAddressesAddressIdMutationKey() {
  return [
    'organisations',
    '/organisations/{partyId}/electronic-addresses/{addressId}',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsPartyIdElectronicAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsPartyIdElectronicAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        ['electronic-addresses'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsPartyIdElectronicAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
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
  const mutationDefaults = getDeleteOrganisationsPartyIdElectronicAddressesAddressIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganisationsPartyIdLicensesQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{partyId}/licenses', params] as const
}

export function getOrganisationsPartyIdLicensesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['licenses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsPartyIdLicensesQueryKey>
  >({
    queryKey: getOrganisationsPartyIdLicensesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .licenses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganisationsPartyIdLicenses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['licenses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganisationsPartyIdLicensesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganisationsPartyIdLicenses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['licenses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganisationsPartyIdLicensesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganisationsPartyIdLicensesMutationKey() {
  return ['organisations', '/organisations/{partyId}/licenses', 'POST'] as const
}

export function getPostOrganisationsPartyIdLicensesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['licenses']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['licenses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsPartyIdLicensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).licenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsPartyIdLicenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organisations>['licenses']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organisations>['licenses']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganisationsPartyIdLicensesMutationOptions<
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

export function getOrganisationsPartyIdLicensesProductIdQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['licenses']>[0],
) {
  return [
    'organisations',
    '/organisations/{partyId}/licenses/{productId}',
    params,
    params2,
  ] as const
}

export function getOrganisationsPartyIdLicensesProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['licenses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsPartyIdLicensesProductIdQueryKey>
  >({
    queryKey: getOrganisationsPartyIdLicensesProductIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .licenses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganisationsPartyIdLicensesProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['licenses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdLicensesProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganisationsPartyIdLicensesProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganisationsPartyIdLicensesProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['licenses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdLicensesProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganisationsPartyIdLicensesProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganisationsPartyIdLicensesProductIdMutationKey() {
  return ['organisations', '/organisations/{partyId}/licenses/{productId}', 'PUT'] as const
}

export function getPutOrganisationsPartyIdLicensesProductIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['licenses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsPartyIdLicensesProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .licenses(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsPartyIdLicensesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['licenses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']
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
  const mutationDefaults = getPutOrganisationsPartyIdLicensesProductIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganisationsPartyIdLicensesProductIdMutationKey() {
  return ['organisations', '/organisations/{partyId}/licenses/{productId}', 'DELETE'] as const
}

export function getDeleteOrganisationsPartyIdLicensesProductIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['licenses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsPartyIdLicensesProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .licenses(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsPartyIdLicensesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['licenses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']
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
  const mutationDefaults = getDeleteOrganisationsPartyIdLicensesProductIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganisationsPartyIdRolesQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{partyId}/roles', params] as const
}

export function getOrganisationsPartyIdRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsPartyIdRolesQueryKey>
  >({
    queryKey: getOrganisationsPartyIdRolesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganisationsPartyIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganisationsPartyIdRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganisationsPartyIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganisationsPartyIdRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganisationsPartyIdRolesMutationKey() {
  return ['organisations', '/organisations/{partyId}/roles', 'POST'] as const
}

export function getPostOrganisationsPartyIdRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['roles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['roles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsPartyIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsPartyIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organisations>['roles']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organisations>['roles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganisationsPartyIdRolesMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganisationsPartyIdRolesRoleIdQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['roles']>[0],
) {
  return ['organisations', '/organisations/{partyId}/roles/{roleId}', params, params2] as const
}

export function getOrganisationsPartyIdRolesRoleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['roles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsPartyIdRolesRoleIdQueryKey>
  >({
    queryKey: getOrganisationsPartyIdRolesRoleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .roles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganisationsPartyIdRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['roles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganisationsPartyIdRolesRoleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganisationsPartyIdRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['roles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsPartyIdRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganisationsPartyIdRolesRoleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganisationsPartyIdRolesRoleIdMutationKey() {
  return ['organisations', '/organisations/{partyId}/roles/{roleId}', 'PUT'] as const
}

export function getPutOrganisationsPartyIdRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsPartyIdRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).roles(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsPartyIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['roles']>['put']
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
  const mutationDefaults = getPutOrganisationsPartyIdRolesRoleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganisationsPartyIdRolesRoleIdMutationKey() {
  return ['organisations', '/organisations/{partyId}/roles/{roleId}', 'DELETE'] as const
}

export function getDeleteOrganisationsPartyIdRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsPartyIdRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .roles(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsPartyIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']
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
  const mutationDefaults = getDeleteOrganisationsPartyIdRolesRoleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
