import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDnsKey() {
  return ['dns'] as const
}

export function getGetDnsV2ProjectsProjectLocationsLocationKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationManagedZonesKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationManagedZones<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['managedZones']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['managedZones']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationManagedZones<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['managedZones']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['managedZones']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDnsV2ProjectsProjectLocationsLocationManagedZonesKey() {
  return ['dns', '/dns/v2/projects/{project}/locations/{location}/managedZones', 'POST'] as const
}

export function usePostDnsV2ProjectsProjectLocationsLocationManagedZones<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['managedZones']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDnsV2ProjectsProjectLocationsLocationManagedZonesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['managedZones']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['post']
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
              ReturnType<
                ReturnType<typeof client.dns.v2.projects>['locations']
              >['managedZones']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.dns.v2.projects>['locations']
              >['managedZones']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
    'PUT',
  ] as const
}

export function usePutDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['put']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
    'DELETE',
  ] as const
}

export function useDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['delete']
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
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
    'PATCH',
  ] as const
}

export function usePatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['patch']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['changes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/changes',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['changes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['changes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['changes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['changes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['changes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['changes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/changes',
    'POST',
  ] as const
}

export function usePostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['changes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['changes']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['changes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['changes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['changes']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['changes']['post']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['changes']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['changes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .changes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['changes']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['changes']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/changes/{changeId}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['changes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['changes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['changes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['changes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .changes(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['changes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['changes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['changes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['changes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .changes(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['dnsKeys']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/dnsKeys',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['dnsKeys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['dnsKeys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['dnsKeys']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['dnsKeys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .dnsKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['dnsKeys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['dnsKeys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['dnsKeys']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['dnsKeys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .dnsKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['dnsKeys']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['dnsKeys']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/dnsKeys/{dnsKeyId}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['dnsKeys']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['dnsKeys']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['dnsKeys']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['dnsKeys']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['dnsKeys']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .dnsKeys(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['dnsKeys']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['dnsKeys']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['dnsKeys']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['dnsKeys']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['dnsKeys']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .dnsKeys(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['operations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/operations',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['operations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['operations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['operations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['operations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['operations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['operations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['operations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['operations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['operations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['operations']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/operations/{operation}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['operations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['operations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .operations(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['operations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['operations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .operations(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .rrsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .rrsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets',
    'POST',
  ] as const
}

export function usePostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['rrsets']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['rrsets']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['rrsets']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['rrsets']['post']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .rrsets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']
      >
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets/{name}/{type}',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['rrsets']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['rrsets']
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeKey(
            params,
            params2,
            params3,
            params4,
            params5,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['rrsets']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .rrsets(params4)(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['rrsets']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['rrsets']
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeKey(
            params,
            params2,
            params3,
            params4,
            params5,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['rrsets']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .rrsets(params4)(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets/{name}/{type}',
    'DELETE',
  ] as const
}

export function useDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['rrsets']
              >
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']
            >
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']
            >
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['rrsets']
              >
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']
            >
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']
            >
          >['delete']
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
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['rrsets']
                >
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['rrsets']
                >
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .rrsets(params4)(params5)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets/{name}/{type}',
    'PATCH',
  ] as const
}

export function usePatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['rrsets']
              >
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']
            >
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']
            >
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['rrsets']
              >
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']
            >
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']
            >
          >['patch']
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
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['rrsets']
                >
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['rrsets']
                >
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .managedZones(params3)
          .rrsets(params4)(params5)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationPoliciesKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/policies',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationPoliciesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationPoliciesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDnsV2ProjectsProjectLocationsLocationPoliciesKey() {
  return ['dns', '/dns/v2/projects/{project}/locations/{location}/policies', 'POST'] as const
}

export function usePostDnsV2ProjectsProjectLocationsLocationPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDnsV2ProjectsProjectLocationsLocationPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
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
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .policies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationPoliciesPolicyKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationPoliciesPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationPoliciesPolicyKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .policies(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationPoliciesPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationPoliciesPolicyKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .policies(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDnsV2ProjectsProjectLocationsLocationPoliciesPolicyKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
    'PUT',
  ] as const
}

export function usePutDnsV2ProjectsProjectLocationsLocationPoliciesPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDnsV2ProjectsProjectLocationsLocationPoliciesPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['put']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .policies(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicyKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
    'DELETE',
  ] as const
}

export function useDeleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['delete']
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
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .policies(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDnsV2ProjectsProjectLocationsLocationPoliciesPolicyKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
    'PATCH',
  ] as const
}

export function usePatchDnsV2ProjectsProjectLocationsLocationPoliciesPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDnsV2ProjectsProjectLocationsLocationPoliciesPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['patch']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .policies(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationResponsePolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.dns.v2.projects>['locations']
        >['responsePolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['responsePolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['responsePolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationResponsePolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.dns.v2.projects>['locations']
        >['responsePolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['responsePolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['responsePolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDnsV2ProjectsProjectLocationsLocationResponsePoliciesKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies',
    'POST',
  ] as const
}

export function usePostDnsV2ProjectsProjectLocationsLocationResponsePolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.dns.v2.projects>['locations']
        >['responsePolicies']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['responsePolicies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.dns.v2.projects>['locations']
          >['responsePolicies']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.dns.v2.projects>['locations']
          >['responsePolicies']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDnsV2ProjectsProjectLocationsLocationResponsePoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['responsePolicies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.dns.v2.projects>['locations']
          >['responsePolicies']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.dns.v2.projects>['locations']
          >['responsePolicies']['post']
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
              ReturnType<
                ReturnType<typeof client.dns.v2.projects>['locations']
              >['responsePolicies']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.dns.v2.projects>['locations']
              >['responsePolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
    'PUT',
  ] as const
}

export function usePutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['put']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
    'DELETE',
  ] as const
}

export function useDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['delete']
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
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
    'PATCH',
  ] as const
}

export function usePatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['patch']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies(params3)
          .rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies(params3)
          .rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules',
    'POST',
  ] as const
}

export function usePostDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']['post']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies(params3)
          .rules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies(params3)
          .rules(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies(params3)
          .rules(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
    'PUT',
  ] as const
}

export function usePutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
          >['put']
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
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.dns.v2.projects>['locations']
                  >['responsePolicies']
                >['rules']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.dns.v2.projects>['locations']
                  >['responsePolicies']
                >['rules']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies(params3)
          .rules(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
    'DELETE',
  ] as const
}

export function useDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
          >['delete']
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.dns.v2.projects>['locations']
                  >['responsePolicies']
                >['rules']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.dns.v2.projects>['locations']
                  >['responsePolicies']
                >['rules']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies(params3)
          .rules(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
    'PATCH',
  ] as const
}

export function usePatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
          >['patch']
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
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.dns.v2.projects>['locations']
                  >['responsePolicies']
                >['rules']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.dns.v2.projects>['locations']
                  >['responsePolicies']
                >['rules']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dns.v2
          .projects(params)
          .locations(params2)
          .responsePolicies(params3)
          .rules(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
