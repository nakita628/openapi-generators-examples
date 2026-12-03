import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createBusinessNames<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-names']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['business-names']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBusinessNamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['business-names']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBusinessNamesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createClassificationsAddressTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassificationsAddressTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['address-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClassificationsAddressTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createClassificationsBusinessNameLifecycleStates<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassificationsBusinessNameLifecycleStatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.classifications)['business-name-lifecycle-states']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassificationsBusinessNameLifecycleStatesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createClassificationsElectronicAddressTypes<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['electronic-address-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassificationsElectronicAddressTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['electronic-address-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassificationsElectronicAddressTypesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createClassificationsGenders<
  TData = Extract<
    Awaited<ReturnType<typeof client.classifications.genders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.genders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.classifications.genders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassificationsGendersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classifications.genders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClassificationsGendersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createClassificationsLegalEntityTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassificationsLegalEntityTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['legal-entity-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassificationsLegalEntityTypesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createClassificationsLicenseLifecycleStates<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassificationsLicenseLifecycleStatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['license-lifecycle-states']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassificationsLicenseLifecycleStatesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createClassificationsLicenseTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassificationsLicenseTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['license-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClassificationsLicenseTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createClassificationsNameDirections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassificationsNameDirectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['name-directions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassificationsNameDirectionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createClassificationsNamePrefixes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassificationsNamePrefixesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['name-prefixes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClassificationsNamePrefixesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createClassificationsNameTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassificationsNameTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['name-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClassificationsNameTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createClassificationsRegisteredIdentifierTypes<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassificationsRegisteredIdentifierTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['registered-identifier-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassificationsRegisteredIdentifierTypesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createClassificationsRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.classifications.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.roles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.classifications.roles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassificationsRolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classifications.roles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClassificationsRolesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createIndividuals<
  TData = Extract<Awaited<ReturnType<typeof client.individuals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.individuals.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.individuals.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndividualsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.individuals.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getIndividualsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostIndividuals<
  TError = Exclude<Awaited<ReturnType<typeof client.individuals.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.individuals.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.individuals.post>[0]
            options: Parameters<typeof client.individuals.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIndividualsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIndividualsPartyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.individuals>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndividualsPartyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndividualsPartyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutIndividualsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutIndividualsPartyIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteIndividualsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIndividualsPartyIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIndividualsPartyIdAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.individuals>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndividualsPartyIdAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['addresses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndividualsPartyIdAddressesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostIndividualsPartyIdAddresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIndividualsPartyIdAddressesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIndividualsPartyIdAddressesAddressId<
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
  params: () => Parameters<typeof client.individuals>[0],
  params2: () => Parameters<ReturnType<typeof client.individuals>['addresses']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndividualsPartyIdAddressesAddressIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndividualsPartyIdAddressesAddressIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutIndividualsPartyIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  params2: () => Parameters<ReturnType<typeof client.individuals>['addresses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutIndividualsPartyIdAddressesAddressIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteIndividualsPartyIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  params2: () => Parameters<ReturnType<typeof client.individuals>['addresses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIndividualsPartyIdAddressesAddressIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIndividualsPartyIdBusinessNames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.individuals>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndividualsPartyIdBusinessNamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['business-names']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndividualsPartyIdBusinessNamesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostIndividualsPartyIdBusinessNames<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIndividualsPartyIdBusinessNamesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIndividualsPartyIdBusinessNamesProductId<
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
  params: () => Parameters<typeof client.individuals>[0],
  params2: () => Parameters<ReturnType<typeof client.individuals>['business-names']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndividualsPartyIdBusinessNamesProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndividualsPartyIdBusinessNamesProductIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutIndividualsPartyIdBusinessNamesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  params2: () => Parameters<ReturnType<typeof client.individuals>['business-names']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutIndividualsPartyIdBusinessNamesProductIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteIndividualsPartyIdBusinessNamesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  params2: () => Parameters<ReturnType<typeof client.individuals>['business-names']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIndividualsPartyIdBusinessNamesProductIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIndividualsPartyIdElectronicAddresses<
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
  params: () => Parameters<typeof client.individuals>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndividualsPartyIdElectronicAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndividualsPartyIdElectronicAddressesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostIndividualsPartyIdElectronicAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.individuals>['electronic-addresses']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.individuals>['electronic-addresses']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIndividualsPartyIdElectronicAddressesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIndividualsPartyIdElectronicAddressesAddressId<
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
  params: () => Parameters<typeof client.individuals>[0],
  params2: () => Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndividualsPartyIdElectronicAddressesAddressIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutIndividualsPartyIdElectronicAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  params2: () => Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutIndividualsPartyIdElectronicAddressesAddressIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteIndividualsPartyIdElectronicAddressesAddressId<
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
  params: () => Parameters<typeof client.individuals>[0],
  params2: () => Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIndividualsPartyIdElectronicAddressesAddressIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIndividualsPartyIdLicenses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.individuals>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndividualsPartyIdLicensesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['licenses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndividualsPartyIdLicensesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostIndividualsPartyIdLicenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIndividualsPartyIdLicensesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIndividualsPartyIdLicensesProductId<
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
  params: () => Parameters<typeof client.individuals>[0],
  params2: () => Parameters<ReturnType<typeof client.individuals>['licenses']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndividualsPartyIdLicensesProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndividualsPartyIdLicensesProductIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutIndividualsPartyIdLicensesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  params2: () => Parameters<ReturnType<typeof client.individuals>['licenses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutIndividualsPartyIdLicensesProductIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteIndividualsPartyIdLicensesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  params2: () => Parameters<ReturnType<typeof client.individuals>['licenses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIndividualsPartyIdLicensesProductIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIndividualsPartyIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.individuals>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndividualsPartyIdRolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['roles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndividualsPartyIdRolesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostIndividualsPartyIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIndividualsPartyIdRolesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIndividualsPartyIdRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.individuals>[0],
  params2: () => Parameters<ReturnType<typeof client.individuals>['roles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndividualsPartyIdRolesRoleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndividualsPartyIdRolesRoleIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutIndividualsPartyIdRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  params2: () => Parameters<ReturnType<typeof client.individuals>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['roles']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutIndividualsPartyIdRolesRoleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteIndividualsPartyIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.individuals>[0],
  params2: () => Parameters<ReturnType<typeof client.individuals>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIndividualsPartyIdRolesRoleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createLicenses<
  TData = Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLicensesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.licenses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getLicensesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOrganisations<
  TData = Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.organisations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOrganisationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostOrganisations<
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.organisations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.organisations.post>[0]
            options: Parameters<typeof client.organisations.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrganisationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createOrganisationsPartyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsPartyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsPartyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutOrganisationsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOrganisationsPartyIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteOrganisationsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOrganisationsPartyIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createOrganisationsPartyIdAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsPartyIdAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['addresses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsPartyIdAddressesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostOrganisationsPartyIdAddresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrganisationsPartyIdAddressesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createOrganisationsPartyIdAddressesAddressId<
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
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addresses']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsPartyIdAddressesAddressIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsPartyIdAddressesAddressIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutOrganisationsPartyIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addresses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOrganisationsPartyIdAddressesAddressIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteOrganisationsPartyIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addresses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOrganisationsPartyIdAddressesAddressIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createOrganisationsPartyIdBusinessNames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsPartyIdBusinessNamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['business-names']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsPartyIdBusinessNamesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostOrganisationsPartyIdBusinessNames<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organisations>['business-names']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['business-names']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrganisationsPartyIdBusinessNamesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createOrganisationsPartyIdBusinessNamesProductId<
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
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['business-names']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsPartyIdBusinessNamesProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsPartyIdBusinessNamesProductIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutOrganisationsPartyIdBusinessNamesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['business-names']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']
              >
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOrganisationsPartyIdBusinessNamesProductIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteOrganisationsPartyIdBusinessNamesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['business-names']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOrganisationsPartyIdBusinessNamesProductIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createOrganisationsPartyIdElectronicAddresses<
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
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsPartyIdElectronicAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsPartyIdElectronicAddressesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostOrganisationsPartyIdElectronicAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrganisationsPartyIdElectronicAddressesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createOrganisationsPartyIdElectronicAddressesAddressId<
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
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsPartyIdElectronicAddressesAddressIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutOrganisationsPartyIdElectronicAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOrganisationsPartyIdElectronicAddressesAddressIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteOrganisationsPartyIdElectronicAddressesAddressId<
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
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['electronic-addresses']
                >['delete']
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteOrganisationsPartyIdElectronicAddressesAddressIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createOrganisationsPartyIdLicenses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsPartyIdLicensesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['licenses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsPartyIdLicensesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostOrganisationsPartyIdLicenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrganisationsPartyIdLicensesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createOrganisationsPartyIdLicensesProductId<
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
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['licenses']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsPartyIdLicensesProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsPartyIdLicensesProductIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutOrganisationsPartyIdLicensesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['licenses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOrganisationsPartyIdLicensesProductIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteOrganisationsPartyIdLicensesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['licenses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOrganisationsPartyIdLicensesProductIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createOrganisationsPartyIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsPartyIdRolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['roles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsPartyIdRolesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostOrganisationsPartyIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrganisationsPartyIdRolesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createOrganisationsPartyIdRolesRoleId<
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
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['roles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsPartyIdRolesRoleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsPartyIdRolesRoleIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutOrganisationsPartyIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>
            >,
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOrganisationsPartyIdRolesRoleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteOrganisationsPartyIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOrganisationsPartyIdRolesRoleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
