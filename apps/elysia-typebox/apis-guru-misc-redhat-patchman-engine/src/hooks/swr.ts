import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiPatchV1AdvisoriesKey(
  options?: Parameters<typeof client.api.patch.v1.advisories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/advisories', keyArgs] as const
}

export function useGetApiPatchV1Advisories<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.patch.v1.advisories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1AdvisoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.advisories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1Advisories<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.patch.v1.advisories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1AdvisoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.advisories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1AdvisoriesAdvisoryIdKey(
  params: Parameters<typeof client.api.patch.v1.advisories>[0],
) {
  return ['api', '/api/patch/v1/advisories/{advisory_id}', params] as const
}

export function useGetApiPatchV1AdvisoriesAdvisoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.advisories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.advisories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1AdvisoriesAdvisoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.advisories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1AdvisoriesAdvisoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.advisories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.advisories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1AdvisoriesAdvisoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.advisories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1AdvisoriesAdvisoryIdSystemsKey(
  params: Parameters<typeof client.api.patch.v1.advisories>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/advisories/{advisory_id}/systems', params, keyArgs] as const
}

export function useGetApiPatchV1AdvisoriesAdvisoryIdSystems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.advisories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1AdvisoriesAdvisoryIdSystemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1
          .advisories(params)
          .systems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1AdvisoriesAdvisoryIdSystems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.advisories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1AdvisoriesAdvisoryIdSystemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1
          .advisories(params)
          .systems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1ExportAdvisoriesKey(
  options?: Parameters<typeof client.api.patch.v1.export.advisories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/advisories', keyArgs] as const
}

export function useGetApiPatchV1ExportAdvisories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.patch.v1.export.advisories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1ExportAdvisoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.export.advisories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1ExportAdvisories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.patch.v1.export.advisories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1ExportAdvisoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.export.advisories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1ExportAdvisoriesAdvisoryIdSystemsKey(
  params: Parameters<typeof client.api.patch.v1.export.advisories>[0],
  options?: Parameters<
    ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/advisories/{advisory_id}/systems', params, keyArgs] as const
}

export function useGetApiPatchV1ExportAdvisoriesAdvisoryIdSystems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.export.advisories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1ExportAdvisoriesAdvisoryIdSystemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.export
          .advisories(params)
          .systems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1ExportAdvisoriesAdvisoryIdSystems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.export.advisories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1ExportAdvisoriesAdvisoryIdSystemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.export
          .advisories(params)
          .systems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1ExportPackagesKey(
  options?: Parameters<typeof client.api.patch.v1.export.packages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/packages', keyArgs] as const
}

export function useGetApiPatchV1ExportPackages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.patch.v1.export.packages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1ExportPackagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.export.packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1ExportPackages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.patch.v1.export.packages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1ExportPackagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.export.packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1ExportPackagesPackageNameSystemsKey(
  params: Parameters<typeof client.api.patch.v1.export.packages>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/packages/{package_name}/systems', params, keyArgs] as const
}

export function useGetApiPatchV1ExportPackagesPackageNameSystems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.export.packages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1ExportPackagesPackageNameSystemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.export
          .packages(params)
          .systems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1ExportPackagesPackageNameSystems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.export.packages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1ExportPackagesPackageNameSystemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.export
          .packages(params)
          .systems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1ExportSystemsKey(
  options?: Parameters<typeof client.api.patch.v1.export.systems.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/systems', keyArgs] as const
}

export function useGetApiPatchV1ExportSystems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.patch.v1.export.systems.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1ExportSystemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.export.systems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1ExportSystems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.patch.v1.export.systems.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1ExportSystemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.export.systems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1ExportSystemsInventoryIdAdvisoriesKey(
  params: Parameters<typeof client.api.patch.v1.export.systems>[0],
  options?: Parameters<
    ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/systems/{inventory_id}/advisories', params, keyArgs] as const
}

export function useGetApiPatchV1ExportSystemsInventoryIdAdvisories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.export.systems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1ExportSystemsInventoryIdAdvisoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.export
          .systems(params)
          .advisories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1ExportSystemsInventoryIdAdvisories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.export.systems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1ExportSystemsInventoryIdAdvisoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.export
          .systems(params)
          .advisories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1ExportSystemsInventoryIdPackagesKey(
  params: Parameters<typeof client.api.patch.v1.export.systems>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/systems/{inventory_id}/packages', params, keyArgs] as const
}

export function useGetApiPatchV1ExportSystemsInventoryIdPackages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.export.systems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1ExportSystemsInventoryIdPackagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.export
          .systems(params)
          .packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1ExportSystemsInventoryIdPackages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.export.systems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1ExportSystemsInventoryIdPackagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.export
          .systems(params)
          .packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1PackagesIndexKey(
  options?: Parameters<typeof client.api.patch.v1.packages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/packages/', keyArgs] as const
}

export function useGetApiPatchV1PackagesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.patch.v1.packages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1PackagesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1PackagesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.patch.v1.packages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1PackagesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1PackagesPackageNameKey(
  params: Parameters<typeof client.api.patch.v1.packages>[0],
) {
  return ['api', '/api/patch/v1/packages/{package_name}', params] as const
}

export function useGetApiPatchV1PackagesPackageName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.packages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1PackagesPackageNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.packages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1PackagesPackageName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.packages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1PackagesPackageNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.packages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1PackagesPackageNameSystemsKey(
  params: Parameters<typeof client.api.patch.v1.packages>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/packages/{package_name}/systems', params, keyArgs] as const
}

export function useGetApiPatchV1PackagesPackageNameSystems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.packages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1PackagesPackageNameSystemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1
          .packages(params)
          .systems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1PackagesPackageNameSystems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.packages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1PackagesPackageNameSystemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1
          .packages(params)
          .systems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1PackagesPackageNameVersionsKey(
  params: Parameters<typeof client.api.patch.v1.packages>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/packages/{package_name}/versions', params, keyArgs] as const
}

export function useGetApiPatchV1PackagesPackageNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.packages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1PackagesPackageNameVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1
          .packages(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1PackagesPackageNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.packages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1PackagesPackageNameVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1
          .packages(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1SystemsKey(
  options?: Parameters<typeof client.api.patch.v1.systems.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/systems', keyArgs] as const
}

export function useGetApiPatchV1Systems<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.patch.v1.systems.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1SystemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.systems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1Systems<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.patch.v1.systems.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1SystemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.systems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1SystemsInventoryIdKey(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
) {
  return ['api', '/api/patch/v1/systems/{inventory_id}', params] as const
}

export function useGetApiPatchV1SystemsInventoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1SystemsInventoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.systems(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1SystemsInventoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1SystemsInventoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1.systems(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiPatchV1SystemsInventoryIdKey() {
  return ['api', '/api/patch/v1/systems/{inventory_id}', 'DELETE'] as const
}

export function useDeleteApiPatchV1SystemsInventoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPatchV1SystemsInventoryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.patch.v1
          .systems(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPatchV1SystemsInventoryIdAdvisoriesKey(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/systems/{inventory_id}/advisories', params, keyArgs] as const
}

export function useGetApiPatchV1SystemsInventoryIdAdvisories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1SystemsInventoryIdAdvisoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1
          .systems(params)
          .advisories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1SystemsInventoryIdAdvisories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1SystemsInventoryIdAdvisoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1
          .systems(params)
          .advisories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPatchV1SystemsInventoryIdPackagesKey(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/systems/{inventory_id}/packages', params, keyArgs] as const
}

export function useGetApiPatchV1SystemsInventoryIdPackages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1SystemsInventoryIdPackagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1
          .systems(params)
          .packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPatchV1SystemsInventoryIdPackages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPatchV1SystemsInventoryIdPackagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.patch.v1
          .systems(params)
          .packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPatchV1ViewsAdvisoriesSystemsKey() {
  return ['api', '/api/patch/v1/views/advisories/systems', 'POST'] as const
}

export function usePostApiPatchV1ViewsAdvisoriesSystems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.views.advisories.systems.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.views.advisories.systems.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.patch.v1.views.advisories.systems.post>[0]
      options?: Parameters<typeof client.api.patch.v1.views.advisories.systems.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPatchV1ViewsAdvisoriesSystemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.patch.v1.views.advisories.systems.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.patch.v1.views.advisories.systems.post>[0]
        options?: Parameters<typeof client.api.patch.v1.views.advisories.systems.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.patch.v1.views.advisories.systems.post>[0]
            options?: Parameters<typeof client.api.patch.v1.views.advisories.systems.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.patch.v1.views.advisories.systems.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPatchV1ViewsSystemsAdvisoriesKey() {
  return ['api', '/api/patch/v1/views/systems/advisories', 'POST'] as const
}

export function usePostApiPatchV1ViewsSystemsAdvisories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.views.systems.advisories.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.views.systems.advisories.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.patch.v1.views.systems.advisories.post>[0]
      options?: Parameters<typeof client.api.patch.v1.views.systems.advisories.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPatchV1ViewsSystemsAdvisoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.patch.v1.views.systems.advisories.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.patch.v1.views.systems.advisories.post>[0]
        options?: Parameters<typeof client.api.patch.v1.views.systems.advisories.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.patch.v1.views.systems.advisories.post>[0]
            options?: Parameters<typeof client.api.patch.v1.views.systems.advisories.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.patch.v1.views.systems.advisories.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
