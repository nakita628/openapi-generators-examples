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

export function getBusinessNamesQueryOptions(
  options: Parameters<(typeof client)['business-names']['get']>[0],
) {
  return {
    queryKey: getBusinessNamesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['business-names'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['business-names']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['business-names']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessNamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['business-names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBusinessNamesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['business-names'].get({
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

export function getClassificationsAddressTypesQueryKey() {
  return ['classifications', '/classifications/address-types'] as const
}

export function getClassificationsAddressTypesQueryOptions(
  options?: Parameters<(typeof client.classifications)['address-types']['get']>[0],
) {
  return {
    queryKey: getClassificationsAddressTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.classifications['address-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClassificationsAddressTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getClassificationsAddressTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.classifications['address-types'].get({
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

export function getClassificationsBusinessNameLifecycleStatesQueryKey() {
  return ['classifications', '/classifications/business-name-lifecycle-states'] as const
}

export function getClassificationsBusinessNameLifecycleStatesQueryOptions(
  options?: Parameters<(typeof client.classifications)['business-name-lifecycle-states']['get']>[0],
) {
  return {
    queryKey: getClassificationsBusinessNameLifecycleStatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.classifications['business-name-lifecycle-states'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClassificationsBusinessNameLifecycleStatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getClassificationsBusinessNameLifecycleStatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.classifications['business-name-lifecycle-states'].get({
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

export function getClassificationsElectronicAddressTypesQueryKey() {
  return ['classifications', '/classifications/electronic-address-types'] as const
}

export function getClassificationsElectronicAddressTypesQueryOptions(
  options?: Parameters<(typeof client.classifications)['electronic-address-types']['get']>[0],
) {
  return {
    queryKey: getClassificationsElectronicAddressTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.classifications['electronic-address-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['electronic-address-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['electronic-address-types']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClassificationsElectronicAddressTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getClassificationsElectronicAddressTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.classifications['electronic-address-types'].get({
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

export function getClassificationsGendersQueryKey() {
  return ['classifications', '/classifications/genders'] as const
}

export function getClassificationsGendersQueryOptions(
  options?: Parameters<typeof client.classifications.genders.get>[0],
) {
  return {
    queryKey: getClassificationsGendersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.classifications.genders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.classifications.genders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.classifications.genders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClassificationsGendersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classifications.genders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getClassificationsGendersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.classifications.genders.get({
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

export function getClassificationsLegalEntityTypesQueryKey() {
  return ['classifications', '/classifications/legal-entity-types'] as const
}

export function getClassificationsLegalEntityTypesQueryOptions(
  options?: Parameters<(typeof client.classifications)['legal-entity-types']['get']>[0],
) {
  return {
    queryKey: getClassificationsLegalEntityTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.classifications['legal-entity-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClassificationsLegalEntityTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getClassificationsLegalEntityTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.classifications['legal-entity-types'].get({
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

export function getClassificationsLicenseLifecycleStatesQueryKey() {
  return ['classifications', '/classifications/license-lifecycle-states'] as const
}

export function getClassificationsLicenseLifecycleStatesQueryOptions(
  options?: Parameters<(typeof client.classifications)['license-lifecycle-states']['get']>[0],
) {
  return {
    queryKey: getClassificationsLicenseLifecycleStatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.classifications['license-lifecycle-states'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClassificationsLicenseLifecycleStatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getClassificationsLicenseLifecycleStatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.classifications['license-lifecycle-states'].get({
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

export function getClassificationsLicenseTypesQueryKey() {
  return ['classifications', '/classifications/license-types'] as const
}

export function getClassificationsLicenseTypesQueryOptions(
  options?: Parameters<(typeof client.classifications)['license-types']['get']>[0],
) {
  return {
    queryKey: getClassificationsLicenseTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.classifications['license-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClassificationsLicenseTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getClassificationsLicenseTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.classifications['license-types'].get({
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

export function getClassificationsNameDirectionsQueryKey() {
  return ['classifications', '/classifications/name-directions'] as const
}

export function getClassificationsNameDirectionsQueryOptions(
  options?: Parameters<(typeof client.classifications)['name-directions']['get']>[0],
) {
  return {
    queryKey: getClassificationsNameDirectionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.classifications['name-directions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClassificationsNameDirectionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getClassificationsNameDirectionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.classifications['name-directions'].get({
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

export function getClassificationsNamePrefixesQueryKey() {
  return ['classifications', '/classifications/name-prefixes'] as const
}

export function getClassificationsNamePrefixesQueryOptions(
  options?: Parameters<(typeof client.classifications)['name-prefixes']['get']>[0],
) {
  return {
    queryKey: getClassificationsNamePrefixesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.classifications['name-prefixes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClassificationsNamePrefixesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getClassificationsNamePrefixesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.classifications['name-prefixes'].get({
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

export function getClassificationsNameTypesQueryKey() {
  return ['classifications', '/classifications/name-types'] as const
}

export function getClassificationsNameTypesQueryOptions(
  options?: Parameters<(typeof client.classifications)['name-types']['get']>[0],
) {
  return {
    queryKey: getClassificationsNameTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.classifications['name-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClassificationsNameTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.classifications)['name-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getClassificationsNameTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.classifications['name-types'].get({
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

export function getClassificationsRegisteredIdentifierTypesQueryKey() {
  return ['classifications', '/classifications/registered-identifier-types'] as const
}

export function getClassificationsRegisteredIdentifierTypesQueryOptions(
  options?: Parameters<(typeof client.classifications)['registered-identifier-types']['get']>[0],
) {
  return {
    queryKey: getClassificationsRegisteredIdentifierTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.classifications['registered-identifier-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClassificationsRegisteredIdentifierTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getClassificationsRegisteredIdentifierTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.classifications['registered-identifier-types'].get({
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

export function getClassificationsRolesQueryKey() {
  return ['classifications', '/classifications/roles'] as const
}

export function getClassificationsRolesQueryOptions(
  options?: Parameters<typeof client.classifications.roles.get>[0],
) {
  return {
    queryKey: getClassificationsRolesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.classifications.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.classifications.roles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.classifications.roles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClassificationsRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classifications.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getClassificationsRolesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.classifications.roles.get({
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

export function getIndividualsQueryKey(options: Parameters<typeof client.individuals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['individuals', '/individuals', keyArgs] as const
}

export function getIndividualsQueryOptions(options: Parameters<typeof client.individuals.get>[0]) {
  return {
    queryKey: getIndividualsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.individuals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIndividuals<
  TData = Extract<Awaited<ReturnType<typeof client.individuals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.individuals.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.individuals.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.individuals.get>>, { error: null }>['data'],
          ReturnType<typeof getIndividualsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.individuals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndividualsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.individuals.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.individuals.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.individuals.post>[0]
            options: Parameters<typeof client.individuals.post>[1]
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

export function getIndividualsPartyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
) {
  return ['individuals', '/individuals/{partyId}', toValue(params)] as const
}

export function getIndividualsPartyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: Parameters<ReturnType<typeof client.individuals>['get']>[0],
) {
  return {
    queryKey: computed(() => getIndividualsPartyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .individuals(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIndividualsPartyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individuals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIndividualsPartyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .individuals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>) {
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
      const { data, error } = await client.individuals(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>) {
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
      const { data, error } = await client.individuals(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
) {
  return ['individuals', '/individuals/{partyId}/addresses', toValue(params)] as const
}

export function getIndividualsPartyIdAddressesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: Parameters<ReturnType<typeof client.individuals>['addresses']['get']>[0],
) {
  return {
    queryKey: computed(() => getIndividualsPartyIdAddressesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .individuals(toValue(params))
        .addresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIndividualsPartyIdAddressesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIndividualsPartyIdAddressesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .individuals(toValue(params))
          .addresses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>) {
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
      const { data, error } = await client
        .individuals(toValue(params))
        .addresses.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['addresses']>[0]>,
) {
  return [
    'individuals',
    '/individuals/{partyId}/addresses/{addressId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getIndividualsPartyIdAddressesAddressIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['addresses']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>[0],
) {
  return {
    queryKey: computed(() => getIndividualsPartyIdAddressesAddressIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .individuals(toValue(params))
        .addresses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['addresses']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndividualsPartyIdAddressesAddressIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIndividualsPartyIdAddressesAddressIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .individuals(toValue(params))
          .addresses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['addresses']>[0]>,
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
      const { data, error } = await client
        .individuals(toValue(params))
        .addresses(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['addresses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['addresses']>[0]>,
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
        .individuals(toValue(params))
        .addresses(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['addresses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
) {
  return ['individuals', '/individuals/{partyId}/business-names', toValue(params)] as const
}

export function getIndividualsPartyIdBusinessNamesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: Parameters<ReturnType<typeof client.individuals>['business-names']['get']>[0],
) {
  return {
    queryKey: computed(() => getIndividualsPartyIdBusinessNamesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .individuals(toValue(params))
        ['business-names'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIndividualsPartyIdBusinessNamesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIndividualsPartyIdBusinessNamesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .individuals(toValue(params))
          ['business-names'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>) {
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
      const { data, error } = await client
        .individuals(toValue(params))
        ['business-names'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['business-names']>[0]>,
) {
  return [
    'individuals',
    '/individuals/{partyId}/business-names/{productId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getIndividualsPartyIdBusinessNamesProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['business-names']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getIndividualsPartyIdBusinessNamesProductIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .individuals(toValue(params))
        ['business-names'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['business-names']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndividualsPartyIdBusinessNamesProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getIndividualsPartyIdBusinessNamesProductIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .individuals(toValue(params))
          ['business-names'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['business-names']>[0]>,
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
        .individuals(toValue(params))
        ['business-names'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['business-names']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['business-names']>[0]>,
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
        .individuals(toValue(params))
        ['business-names'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['business-names']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
) {
  return ['individuals', '/individuals/{partyId}/electronic-addresses', toValue(params)] as const
}

export function getIndividualsPartyIdElectronicAddressesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']['get']>[0],
) {
  return {
    queryKey: computed(() => getIndividualsPartyIdElectronicAddressesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .individuals(toValue(params))
        ['electronic-addresses'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndividualsPartyIdElectronicAddressesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIndividualsPartyIdElectronicAddressesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .individuals(toValue(params))
          ['electronic-addresses'].get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>) {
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
        .individuals(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0]
  >,
) {
  return [
    'individuals',
    '/individuals/{partyId}/electronic-addresses/{addressId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getIndividualsPartyIdElectronicAddressesAddressIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getIndividualsPartyIdElectronicAddressesAddressIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .individuals(toValue(params))
        ['electronic-addresses'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndividualsPartyIdElectronicAddressesAddressIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getIndividualsPartyIdElectronicAddressesAddressIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .individuals(toValue(params))
          ['electronic-addresses'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0]
  >,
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
        .individuals(toValue(params))
        ['electronic-addresses'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0]
  >,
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
        .individuals(toValue(params))
        ['electronic-addresses'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
) {
  return ['individuals', '/individuals/{partyId}/licenses', toValue(params)] as const
}

export function getIndividualsPartyIdLicensesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: Parameters<ReturnType<typeof client.individuals>['licenses']['get']>[0],
) {
  return {
    queryKey: computed(() => getIndividualsPartyIdLicensesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .individuals(toValue(params))
        .licenses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIndividualsPartyIdLicensesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIndividualsPartyIdLicensesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .individuals(toValue(params))
          .licenses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>) {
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
      const { data, error } = await client.individuals(toValue(params)).licenses.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['licenses']>[0]>,
) {
  return [
    'individuals',
    '/individuals/{partyId}/licenses/{productId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getIndividualsPartyIdLicensesProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['licenses']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>[0],
) {
  return {
    queryKey: computed(() => getIndividualsPartyIdLicensesProductIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .individuals(toValue(params))
        .licenses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['licenses']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndividualsPartyIdLicensesProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIndividualsPartyIdLicensesProductIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .individuals(toValue(params))
          .licenses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['licenses']>[0]>,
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
      const { data, error } = await client
        .individuals(toValue(params))
        .licenses(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['licenses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['licenses']>[0]>,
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
        .individuals(toValue(params))
        .licenses(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['licenses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
) {
  return ['individuals', '/individuals/{partyId}/roles', toValue(params)] as const
}

export function getIndividualsPartyIdRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: Parameters<ReturnType<typeof client.individuals>['roles']['get']>[0],
) {
  return {
    queryKey: computed(() => getIndividualsPartyIdRolesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .individuals(toValue(params))
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIndividualsPartyIdRolesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIndividualsPartyIdRolesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .individuals(toValue(params))
          .roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>) {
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
      const { data, error } = await client.individuals(toValue(params)).roles.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['roles']>[0]>,
) {
  return [
    'individuals',
    '/individuals/{partyId}/roles/{roleId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getIndividualsPartyIdRolesRoleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['roles']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>[0],
) {
  return {
    queryKey: computed(() => getIndividualsPartyIdRolesRoleIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .individuals(toValue(params))
        .roles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['roles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIndividualsPartyIdRolesRoleIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIndividualsPartyIdRolesRoleIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .individuals(toValue(params))
          .roles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['roles']>[0]>,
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
      const { data, error } = await client
        .individuals(toValue(params))
        .roles(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['roles']>[0]>,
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
      const { data, error } = await client
        .individuals(toValue(params))
        .roles(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.individuals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.individuals>['roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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

export function getLicensesQueryOptions(options: Parameters<typeof client.licenses.get>[0]) {
  return {
    queryKey: getLicensesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.licenses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLicenses<
  TData = Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
          ReturnType<typeof getLicensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLicensesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.licenses.get({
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

export function getOrganisationsQueryKey(options: Parameters<typeof client.organisations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organisations', '/organisations', keyArgs] as const
}

export function getOrganisationsQueryOptions(
  options: Parameters<typeof client.organisations.get>[0],
) {
  return {
    queryKey: getOrganisationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organisations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisations<
  TData = Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
          ReturnType<typeof getOrganisationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.organisations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrganisationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organisations.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.organisations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.organisations.post>[0]
            options: Parameters<typeof client.organisations.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{partyId}', toValue(params)] as const
}

export function getOrganisationsPartyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsPartyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsPartyIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganisationsPartyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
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
      const { data, error } = await client.organisations(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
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
      const { data, error } = await client.organisations(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{partyId}/addresses', toValue(params)] as const
}

export function getOrganisationsPartyIdAddressesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['addresses']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsPartyIdAddressesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsPartyIdAddressesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganisationsPartyIdAddressesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addresses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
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
      const { data, error } = await client
        .organisations(toValue(params))
        .addresses.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addresses']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{partyId}/addresses/{addressId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsPartyIdAddressesAddressIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addresses']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsPartyIdAddressesAddressIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addresses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addresses']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsPartyIdAddressesAddressIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganisationsPartyIdAddressesAddressIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addresses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addresses']>[0]>,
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
        .organisations(toValue(params))
        .addresses(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addresses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addresses']>[0]>,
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
        .organisations(toValue(params))
        .addresses(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addresses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{partyId}/business-names', toValue(params)] as const
}

export function getOrganisationsPartyIdBusinessNamesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['business-names']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsPartyIdBusinessNamesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        ['business-names'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsPartyIdBusinessNamesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganisationsPartyIdBusinessNamesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          ['business-names'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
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
        .organisations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['business-names']>[0]
  >,
) {
  return [
    'organisations',
    '/organisations/{partyId}/business-names/{productId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsPartyIdBusinessNamesProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['business-names']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsPartyIdBusinessNamesProductIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        ['business-names'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['business-names']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsPartyIdBusinessNamesProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsPartyIdBusinessNamesProductIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          ['business-names'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['business-names']>[0]
  >,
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
        .organisations(toValue(params))
        ['business-names'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['business-names']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['business-names']>[0]
  >,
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
        .organisations(toValue(params))
        ['business-names'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['business-names']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return [
    'organisations',
    '/organisations/{partyId}/electronic-addresses',
    toValue(params),
  ] as const
}

export function getOrganisationsPartyIdElectronicAddressesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsPartyIdElectronicAddressesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        ['electronic-addresses'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsPartyIdElectronicAddressesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganisationsPartyIdElectronicAddressesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          ['electronic-addresses'].get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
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
        .organisations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0]
  >,
) {
  return [
    'organisations',
    '/organisations/{partyId}/electronic-addresses/{addressId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsPartyIdElectronicAddressesAddressIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsPartyIdElectronicAddressesAddressIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        ['electronic-addresses'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsPartyIdElectronicAddressesAddressIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsPartyIdElectronicAddressesAddressIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          ['electronic-addresses'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0]
  >,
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
        .organisations(toValue(params))
        ['electronic-addresses'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0]
  >,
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
        .organisations(toValue(params))
        ['electronic-addresses'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{partyId}/licenses', toValue(params)] as const
}

export function getOrganisationsPartyIdLicensesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['licenses']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsPartyIdLicensesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .licenses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsPartyIdLicensesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganisationsPartyIdLicensesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .licenses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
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
      const { data, error } = await client
        .organisations(toValue(params))
        .licenses.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['licenses']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{partyId}/licenses/{productId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsPartyIdLicensesProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['licenses']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsPartyIdLicensesProductIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .licenses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['licenses']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsPartyIdLicensesProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganisationsPartyIdLicensesProductIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .licenses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['licenses']>[0]>,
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
        .organisations(toValue(params))
        .licenses(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['licenses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['licenses']>[0]>,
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
        .organisations(toValue(params))
        .licenses(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['licenses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{partyId}/roles', toValue(params)] as const
}

export function getOrganisationsPartyIdRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['roles']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsPartyIdRolesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsPartyIdRolesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganisationsPartyIdRolesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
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
      const { data, error } = await client.organisations(toValue(params)).roles.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['roles']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{partyId}/roles/{roleId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsPartyIdRolesRoleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['roles']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsPartyIdRolesRoleIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .roles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['roles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsPartyIdRolesRoleIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganisationsPartyIdRolesRoleIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .roles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['roles']>[0]>,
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
      const { data, error } = await client
        .organisations(toValue(params))
        .roles(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['roles']>[0]>,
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
        .organisations(toValue(params))
        .roles(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
