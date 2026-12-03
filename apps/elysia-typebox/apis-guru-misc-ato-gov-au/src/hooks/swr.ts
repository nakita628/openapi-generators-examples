import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetBusinessNamesKey() {
  return ['business-names', '/business-names'] as const
}

export function useGetBusinessNames<
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-names']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['business-names']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['business-names']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBusinessNamesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['business-names']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['business-names'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessNames<
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-names']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['business-names']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['business-names']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBusinessNamesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['business-names']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['business-names'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassificationsAddressTypesKey() {
  return ['classifications', '/classifications/address-types'] as const
}

export function useGetClassificationsAddressTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['address-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsAddressTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifications['address-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassificationsAddressTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['address-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsAddressTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['address-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifications['address-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassificationsBusinessNameLifecycleStatesKey() {
  return ['classifications', '/classifications/business-name-lifecycle-states'] as const
}

export function useGetClassificationsBusinessNameLifecycleStates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['business-name-lifecycle-states']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsBusinessNameLifecycleStatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.classifications['business-name-lifecycle-states'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassificationsBusinessNameLifecycleStates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['business-name-lifecycle-states']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsBusinessNameLifecycleStatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.classifications)['business-name-lifecycle-states']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.classifications['business-name-lifecycle-states'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassificationsElectronicAddressTypesKey() {
  return ['classifications', '/classifications/electronic-address-types'] as const
}

export function useGetClassificationsElectronicAddressTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['electronic-address-types']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['electronic-address-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['electronic-address-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsElectronicAddressTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['electronic-address-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.classifications['electronic-address-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassificationsElectronicAddressTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['electronic-address-types']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['electronic-address-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['electronic-address-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsElectronicAddressTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['electronic-address-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.classifications['electronic-address-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassificationsGendersKey() {
  return ['classifications', '/classifications/genders'] as const
}

export function useGetClassificationsGenders<
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.genders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.classifications.genders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.classifications.genders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsGendersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.classifications.genders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifications.genders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassificationsGenders<
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.genders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.classifications.genders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.classifications.genders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsGendersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.classifications.genders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifications.genders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassificationsLegalEntityTypesKey() {
  return ['classifications', '/classifications/legal-entity-types'] as const
}

export function useGetClassificationsLegalEntityTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['legal-entity-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsLegalEntityTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.classifications['legal-entity-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassificationsLegalEntityTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['legal-entity-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsLegalEntityTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['legal-entity-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.classifications['legal-entity-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassificationsLicenseLifecycleStatesKey() {
  return ['classifications', '/classifications/license-lifecycle-states'] as const
}

export function useGetClassificationsLicenseLifecycleStates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['license-lifecycle-states']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsLicenseLifecycleStatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.classifications['license-lifecycle-states'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassificationsLicenseLifecycleStates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['license-lifecycle-states']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsLicenseLifecycleStatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['license-lifecycle-states']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.classifications['license-lifecycle-states'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassificationsLicenseTypesKey() {
  return ['classifications', '/classifications/license-types'] as const
}

export function useGetClassificationsLicenseTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['license-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsLicenseTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifications['license-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassificationsLicenseTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['license-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsLicenseTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['license-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifications['license-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassificationsNameDirectionsKey() {
  return ['classifications', '/classifications/name-directions'] as const
}

export function useGetClassificationsNameDirections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['name-directions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsNameDirectionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifications['name-directions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassificationsNameDirections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['name-directions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsNameDirectionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['name-directions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifications['name-directions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassificationsNamePrefixesKey() {
  return ['classifications', '/classifications/name-prefixes'] as const
}

export function useGetClassificationsNamePrefixes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['name-prefixes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsNamePrefixesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifications['name-prefixes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassificationsNamePrefixes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['name-prefixes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsNamePrefixesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['name-prefixes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifications['name-prefixes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassificationsNameTypesKey() {
  return ['classifications', '/classifications/name-types'] as const
}

export function useGetClassificationsNameTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['name-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsNameTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifications['name-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassificationsNameTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['name-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsNameTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['name-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifications['name-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassificationsRegisteredIdentifierTypesKey() {
  return ['classifications', '/classifications/registered-identifier-types'] as const
}

export function useGetClassificationsRegisteredIdentifierTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['registered-identifier-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsRegisteredIdentifierTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.classifications['registered-identifier-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassificationsRegisteredIdentifierTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.classifications)['registered-identifier-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsRegisteredIdentifierTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.classifications)['registered-identifier-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.classifications['registered-identifier-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassificationsRolesKey() {
  return ['classifications', '/classifications/roles'] as const
}

export function useGetClassificationsRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.classifications.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.classifications.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsRolesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.classifications.roles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifications.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassificationsRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.classifications.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.classifications.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassificationsRolesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.classifications.roles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classifications.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndividualsKey(options: Parameters<typeof client.individuals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['individuals', '/individuals', keyArgs] as const
}

export function useGetIndividuals<
  TError = Exclude<Awaited<ReturnType<typeof client.individuals.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.individuals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.individuals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.individuals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individuals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndividuals<
  TError = Exclude<Awaited<ReturnType<typeof client.individuals.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.individuals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.individuals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.individuals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individuals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndividualsKey() {
  return ['individuals', '/individuals', 'POST'] as const
}

export function usePostIndividuals<
  TError = Exclude<Awaited<ReturnType<typeof client.individuals.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.individuals.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.individuals.post>[0]
      options: Parameters<typeof client.individuals.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndividualsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.individuals.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.individuals.post>[0]
        options: Parameters<typeof client.individuals.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.individuals.post>[0]
            options: Parameters<typeof client.individuals.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.individuals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndividualsPartyIdKey(params: Parameters<typeof client.individuals>[0]) {
  return ['individuals', '/individuals/{partyId}', params] as const
}

export function useGetIndividualsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individuals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individuals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndividualsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individuals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individuals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndividualsPartyIdKey() {
  return ['individuals', '/individuals/{partyId}', 'PUT'] as const
}

export function usePutIndividualsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.individuals>['put']>[0]
        options?: Parameters<ReturnType<typeof client.individuals>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndividualsPartyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.individuals>['put']>[0]
        options?: Parameters<ReturnType<typeof client.individuals>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.individuals>['put']>[0]
            options?: Parameters<ReturnType<typeof client.individuals>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.individuals(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndividualsPartyIdKey() {
  return ['individuals', '/individuals/{partyId}', 'DELETE'] as const
}

export function useDeleteIndividualsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.individuals>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.individuals>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndividualsPartyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.individuals>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.individuals>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.individuals>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.individuals>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.individuals(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndividualsPartyIdAddressesKey(
  params: Parameters<typeof client.individuals>[0],
) {
  return ['individuals', '/individuals/{partyId}/addresses', params] as const
}

export function useGetIndividualsPartyIdAddresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individuals>['addresses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdAddressesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individuals(params).addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndividualsPartyIdAddresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individuals>['addresses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdAddressesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individuals(params).addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndividualsPartyIdAddressesKey() {
  return ['individuals', '/individuals/{partyId}/addresses', 'POST'] as const
}

export function usePostIndividualsPartyIdAddresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.individuals>['addresses']['post']>[0]
        options?: Parameters<ReturnType<typeof client.individuals>['addresses']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndividualsPartyIdAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['addresses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.individuals>['addresses']['post']>[0]
        options?: Parameters<ReturnType<typeof client.individuals>['addresses']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.individuals>['addresses']['post']>[0]
            options?: Parameters<ReturnType<typeof client.individuals>['addresses']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .individuals(params)
          .addresses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndividualsPartyIdAddressesAddressIdKey(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['addresses']>[0],
) {
  return ['individuals', '/individuals/{partyId}/addresses/{addressId}', params, params2] as const
}

export function useGetIndividualsPartyIdAddressesAddressId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdAddressesAddressIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .individuals(params)
          .addresses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndividualsPartyIdAddressesAddressId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdAddressesAddressIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .individuals(params)
          .addresses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndividualsPartyIdAddressesAddressIdKey() {
  return ['individuals', '/individuals/{partyId}/addresses/{addressId}', 'PUT'] as const
}

export function usePutIndividualsPartyIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['addresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndividualsPartyIdAddressesAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']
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
            body: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['addresses']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .individuals(params)
          .addresses(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndividualsPartyIdAddressesAddressIdKey() {
  return ['individuals', '/individuals/{partyId}/addresses/{addressId}', 'DELETE'] as const
}

export function useDeleteIndividualsPartyIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['addresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndividualsPartyIdAddressesAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']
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
              ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['addresses']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .individuals(params)
          .addresses(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndividualsPartyIdBusinessNamesKey(
  params: Parameters<typeof client.individuals>[0],
) {
  return ['individuals', '/individuals/{partyId}/business-names', params] as const
}

export function useGetIndividualsPartyIdBusinessNames<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individuals>['business-names']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdBusinessNamesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .individuals(params)
          ['business-names'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndividualsPartyIdBusinessNames<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individuals>['business-names']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdBusinessNamesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .individuals(params)
          ['business-names'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndividualsPartyIdBusinessNamesKey() {
  return ['individuals', '/individuals/{partyId}/business-names', 'POST'] as const
}

export function usePostIndividualsPartyIdBusinessNames<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.individuals>['business-names']['post']>[0]
        options?: Parameters<ReturnType<typeof client.individuals>['business-names']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndividualsPartyIdBusinessNamesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['business-names']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.individuals>['business-names']['post']>[0]
        options?: Parameters<ReturnType<typeof client.individuals>['business-names']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.individuals>['business-names']['post']>[0]
            options?: Parameters<ReturnType<typeof client.individuals>['business-names']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .individuals(params)
          ['business-names'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndividualsPartyIdBusinessNamesProductIdKey(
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

export function useGetIndividualsPartyIdBusinessNamesProductId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdBusinessNamesProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .individuals(params)
          ['business-names'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndividualsPartyIdBusinessNamesProductId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdBusinessNamesProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .individuals(params)
          ['business-names'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndividualsPartyIdBusinessNamesProductIdKey() {
  return ['individuals', '/individuals/{partyId}/business-names/{productId}', 'PUT'] as const
}

export function usePutIndividualsPartyIdBusinessNamesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['business-names']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndividualsPartyIdBusinessNamesProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']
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
            body: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['business-names']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .individuals(params)
          ['business-names'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndividualsPartyIdBusinessNamesProductIdKey() {
  return ['individuals', '/individuals/{partyId}/business-names/{productId}', 'DELETE'] as const
}

export function useDeleteIndividualsPartyIdBusinessNamesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['business-names']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndividualsPartyIdBusinessNamesProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']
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
              ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['business-names']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .individuals(params)
          ['business-names'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndividualsPartyIdElectronicAddressesKey(
  params: Parameters<typeof client.individuals>[0],
) {
  return ['individuals', '/individuals/{partyId}/electronic-addresses', params] as const
}

export function useGetIndividualsPartyIdElectronicAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdElectronicAddressesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .individuals(params)
          ['electronic-addresses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndividualsPartyIdElectronicAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdElectronicAddressesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .individuals(params)
          ['electronic-addresses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndividualsPartyIdElectronicAddressesKey() {
  return ['individuals', '/individuals/{partyId}/electronic-addresses', 'POST'] as const
}

export function usePostIndividualsPartyIdElectronicAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.individuals>['electronic-addresses']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndividualsPartyIdElectronicAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.individuals>['electronic-addresses']['post']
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
            body: Parameters<
              ReturnType<typeof client.individuals>['electronic-addresses']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.individuals>['electronic-addresses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .individuals(params)
          ['electronic-addresses'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndividualsPartyIdElectronicAddressesAddressIdKey(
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

export function useGetIndividualsPartyIdElectronicAddressesAddressId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdElectronicAddressesAddressIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .individuals(params)
          ['electronic-addresses'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndividualsPartyIdElectronicAddressesAddressId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdElectronicAddressesAddressIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .individuals(params)
          ['electronic-addresses'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndividualsPartyIdElectronicAddressesAddressIdKey() {
  return ['individuals', '/individuals/{partyId}/electronic-addresses/{addressId}', 'PUT'] as const
}

export function usePutIndividualsPartyIdElectronicAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndividualsPartyIdElectronicAddressesAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']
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
            body: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .individuals(params)
          ['electronic-addresses'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndividualsPartyIdElectronicAddressesAddressIdKey() {
  return [
    'individuals',
    '/individuals/{partyId}/electronic-addresses/{addressId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['electronic-addresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndividualsPartyIdElectronicAddressesAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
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
              ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['electronic-addresses']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .individuals(params)
          ['electronic-addresses'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndividualsPartyIdLicensesKey(
  params: Parameters<typeof client.individuals>[0],
) {
  return ['individuals', '/individuals/{partyId}/licenses', params] as const
}

export function useGetIndividualsPartyIdLicenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individuals>['licenses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdLicensesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individuals(params).licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndividualsPartyIdLicenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individuals>['licenses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdLicensesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individuals(params).licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndividualsPartyIdLicensesKey() {
  return ['individuals', '/individuals/{partyId}/licenses', 'POST'] as const
}

export function usePostIndividualsPartyIdLicenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.individuals>['licenses']['post']>[0]
        options?: Parameters<ReturnType<typeof client.individuals>['licenses']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndividualsPartyIdLicensesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['licenses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.individuals>['licenses']['post']>[0]
        options?: Parameters<ReturnType<typeof client.individuals>['licenses']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.individuals>['licenses']['post']>[0]
            options?: Parameters<ReturnType<typeof client.individuals>['licenses']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .individuals(params)
          .licenses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndividualsPartyIdLicensesProductIdKey(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['licenses']>[0],
) {
  return ['individuals', '/individuals/{partyId}/licenses/{productId}', params, params2] as const
}

export function useGetIndividualsPartyIdLicensesProductId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdLicensesProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .individuals(params)
          .licenses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndividualsPartyIdLicensesProductId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdLicensesProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .individuals(params)
          .licenses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndividualsPartyIdLicensesProductIdKey() {
  return ['individuals', '/individuals/{partyId}/licenses/{productId}', 'PUT'] as const
}

export function usePutIndividualsPartyIdLicensesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['licenses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndividualsPartyIdLicensesProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']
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
            body: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['licenses']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .individuals(params)
          .licenses(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndividualsPartyIdLicensesProductIdKey() {
  return ['individuals', '/individuals/{partyId}/licenses/{productId}', 'DELETE'] as const
}

export function useDeleteIndividualsPartyIdLicensesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['licenses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndividualsPartyIdLicensesProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']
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
              ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['licenses']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .individuals(params)
          .licenses(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndividualsPartyIdRolesKey(params: Parameters<typeof client.individuals>[0]) {
  return ['individuals', '/individuals/{partyId}/roles', params] as const
}

export function useGetIndividualsPartyIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individuals>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individuals(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndividualsPartyIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individuals>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individuals(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndividualsPartyIdRolesKey() {
  return ['individuals', '/individuals/{partyId}/roles', 'POST'] as const
}

export function usePostIndividualsPartyIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.individuals>['roles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.individuals>['roles']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndividualsPartyIdRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individuals>['roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.individuals>['roles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.individuals>['roles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.individuals>['roles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.individuals>['roles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.individuals(params).roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndividualsPartyIdRolesRoleIdKey(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['roles']>[0],
) {
  return ['individuals', '/individuals/{partyId}/roles/{roleId}', params, params2] as const
}

export function useGetIndividualsPartyIdRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdRolesRoleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individuals(params).roles(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndividualsPartyIdRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualsPartyIdRolesRoleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individuals(params).roles(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndividualsPartyIdRolesRoleIdKey() {
  return ['individuals', '/individuals/{partyId}/roles/{roleId}', 'PUT'] as const
}

export function usePutIndividualsPartyIdRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndividualsPartyIdRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['roles']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .individuals(params)
          .roles(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndividualsPartyIdRolesRoleIdKey() {
  return ['individuals', '/individuals/{partyId}/roles/{roleId}', 'DELETE'] as const
}

export function useDeleteIndividualsPartyIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.individuals>[0],
  params2: Parameters<ReturnType<typeof client.individuals>['roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndividualsPartyIdRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']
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
              ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.individuals>['roles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .individuals(params)
          .roles(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLicensesKey() {
  return ['licenses', '/licenses'] as const
}

export function useGetLicenses<
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.licenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLicensesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLicenses<
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.licenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLicensesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsKey(options: Parameters<typeof client.organisations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organisations', '/organisations', keyArgs] as const
}

export function useGetOrganisations<
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.organisations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisations<
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.organisations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsKey() {
  return ['organisations', '/organisations', 'POST'] as const
}

export function usePostOrganisations<
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organisations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organisations.post>[0]
      options: Parameters<typeof client.organisations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.organisations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organisations.post>[0]
        options: Parameters<typeof client.organisations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organisations.post>[0]
            options: Parameters<typeof client.organisations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organisations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsPartyIdKey(params: Parameters<typeof client.organisations>[0]) {
  return ['organisations', '/organisations/{partyId}', params] as const
}

export function useGetOrganisationsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsPartyIdKey() {
  return ['organisations', '/organisations/{partyId}', 'PUT'] as const
}

export function usePutOrganisationsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsPartyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organisations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organisations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsPartyIdKey() {
  return ['organisations', '/organisations/{partyId}', 'DELETE'] as const
}

export function useDeleteOrganisationsPartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organisations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsPartyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organisations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organisations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organisations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsPartyIdAddressesKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{partyId}/addresses', params] as const
}

export function useGetOrganisationsPartyIdAddresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['addresses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdAddressesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsPartyIdAddresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['addresses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdAddressesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsPartyIdAddressesKey() {
  return ['organisations', '/organisations/{partyId}/addresses', 'POST'] as const
}

export function usePostOrganisationsPartyIdAddresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['addresses']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['addresses']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsPartyIdAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addresses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['addresses']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['addresses']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organisations>['addresses']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['addresses']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addresses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsPartyIdAddressesAddressIdKey(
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

export function useGetOrganisationsPartyIdAddressesAddressId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdAddressesAddressIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addresses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsPartyIdAddressesAddressId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdAddressesAddressIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addresses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsPartyIdAddressesAddressIdKey() {
  return ['organisations', '/organisations/{partyId}/addresses/{addressId}', 'PUT'] as const
}

export function usePutOrganisationsPartyIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsPartyIdAddressesAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']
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
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addresses']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addresses(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsPartyIdAddressesAddressIdKey() {
  return ['organisations', '/organisations/{partyId}/addresses/{addressId}', 'DELETE'] as const
}

export function useDeleteOrganisationsPartyIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsPartyIdAddressesAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']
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
              ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addresses']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addresses(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsPartyIdBusinessNamesKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{partyId}/business-names', params] as const
}

export function useGetOrganisationsPartyIdBusinessNames<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['business-names']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdBusinessNamesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          ['business-names'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsPartyIdBusinessNames<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['business-names']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdBusinessNamesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          ['business-names'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsPartyIdBusinessNamesKey() {
  return ['organisations', '/organisations/{partyId}/business-names', 'POST'] as const
}

export function usePostOrganisationsPartyIdBusinessNames<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['business-names']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['business-names']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsPartyIdBusinessNamesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['business-names']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['business-names']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['business-names']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organisations>['business-names']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['business-names']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          ['business-names'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsPartyIdBusinessNamesProductIdKey(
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

export function useGetOrganisationsPartyIdBusinessNamesProductId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdBusinessNamesProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          ['business-names'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsPartyIdBusinessNamesProductId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdBusinessNamesProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          ['business-names'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsPartyIdBusinessNamesProductIdKey() {
  return ['organisations', '/organisations/{partyId}/business-names/{productId}', 'PUT'] as const
}

export function usePutOrganisationsPartyIdBusinessNamesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['business-names']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsPartyIdBusinessNamesProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']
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
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['business-names']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          ['business-names'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsPartyIdBusinessNamesProductIdKey() {
  return ['organisations', '/organisations/{partyId}/business-names/{productId}', 'DELETE'] as const
}

export function useDeleteOrganisationsPartyIdBusinessNamesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['business-names']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsPartyIdBusinessNamesProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']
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
              ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['business-names']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          ['business-names'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsPartyIdElectronicAddressesKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{partyId}/electronic-addresses', params] as const
}

export function useGetOrganisationsPartyIdElectronicAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdElectronicAddressesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          ['electronic-addresses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsPartyIdElectronicAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdElectronicAddressesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          ['electronic-addresses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsPartyIdElectronicAddressesKey() {
  return ['organisations', '/organisations/{partyId}/electronic-addresses', 'POST'] as const
}

export function usePostOrganisationsPartyIdElectronicAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organisations>['electronic-addresses']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsPartyIdElectronicAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organisations>['electronic-addresses']['post']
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
            body: Parameters<
              ReturnType<typeof client.organisations>['electronic-addresses']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['electronic-addresses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          ['electronic-addresses'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsPartyIdElectronicAddressesAddressIdKey(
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

export function useGetOrganisationsPartyIdElectronicAddressesAddressId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdElectronicAddressesAddressIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          ['electronic-addresses'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsPartyIdElectronicAddressesAddressId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdElectronicAddressesAddressIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          ['electronic-addresses'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsPartyIdElectronicAddressesAddressIdKey() {
  return [
    'organisations',
    '/organisations/{partyId}/electronic-addresses/{addressId}',
    'PUT',
  ] as const
}

export function usePutOrganisationsPartyIdElectronicAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsPartyIdElectronicAddressesAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']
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
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          ['electronic-addresses'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsPartyIdElectronicAddressesAddressIdKey() {
  return [
    'organisations',
    '/organisations/{partyId}/electronic-addresses/{addressId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['electronic-addresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsPartyIdElectronicAddressesAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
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
              ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['electronic-addresses']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          ['electronic-addresses'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsPartyIdLicensesKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{partyId}/licenses', params] as const
}

export function useGetOrganisationsPartyIdLicenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['licenses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdLicensesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsPartyIdLicenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['licenses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdLicensesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsPartyIdLicensesKey() {
  return ['organisations', '/organisations/{partyId}/licenses', 'POST'] as const
}

export function usePostOrganisationsPartyIdLicenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['licenses']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['licenses']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsPartyIdLicensesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['licenses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['licenses']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['licenses']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organisations>['licenses']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['licenses']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .licenses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsPartyIdLicensesProductIdKey(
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

export function useGetOrganisationsPartyIdLicensesProductId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdLicensesProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .licenses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsPartyIdLicensesProductId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdLicensesProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .licenses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsPartyIdLicensesProductIdKey() {
  return ['organisations', '/organisations/{partyId}/licenses/{productId}', 'PUT'] as const
}

export function usePutOrganisationsPartyIdLicensesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['licenses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsPartyIdLicensesProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']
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
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['licenses']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .licenses(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsPartyIdLicensesProductIdKey() {
  return ['organisations', '/organisations/{partyId}/licenses/{productId}', 'DELETE'] as const
}

export function useDeleteOrganisationsPartyIdLicensesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['licenses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsPartyIdLicensesProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']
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
              ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['licenses']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .licenses(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsPartyIdRolesKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{partyId}/roles', params] as const
}

export function useGetOrganisationsPartyIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsPartyIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsPartyIdRolesKey() {
  return ['organisations', '/organisations/{partyId}/roles', 'POST'] as const
}

export function usePostOrganisationsPartyIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['roles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['roles']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsPartyIdRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['roles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['roles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organisations>['roles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['roles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organisations(params).roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsPartyIdRolesRoleIdKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['roles']>[0],
) {
  return ['organisations', '/organisations/{partyId}/roles/{roleId}', params, params2] as const
}

export function useGetOrganisationsPartyIdRolesRoleId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdRolesRoleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).roles(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsPartyIdRolesRoleId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsPartyIdRolesRoleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).roles(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsPartyIdRolesRoleIdKey() {
  return ['organisations', '/organisations/{partyId}/roles/{roleId}', 'PUT'] as const
}

export function usePutOrganisationsPartyIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsPartyIdRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['roles']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .roles(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsPartyIdRolesRoleIdKey() {
  return ['organisations', '/organisations/{partyId}/roles/{roleId}', 'DELETE'] as const
}

export function useDeleteOrganisationsPartyIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsPartyIdRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']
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
              ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['roles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .roles(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
