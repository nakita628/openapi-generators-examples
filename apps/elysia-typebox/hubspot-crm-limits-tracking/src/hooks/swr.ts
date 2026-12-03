import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getGetCrmLimits202609AssociationsLabelsKey(
  options?: Parameters<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/limits/2026-09/associations/labels', keyArgs] as const
}

export function useGetCrmLimits202609AssociationsLabels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609AssociationsLabelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.limits['2026-09'].associations.labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLimits202609AssociationsLabels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609AssociationsLabelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.limits['2026-09'].associations.labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmLimits202609AssociationsRecordsFromKey() {
  return ['crm', '/crm/limits/2026-09/associations/records/from'] as const
}

export function useGetCrmLimits202609AssociationsRecordsFrom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609AssociationsRecordsFromKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.limits['2026-09'].associations.records.from.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLimits202609AssociationsRecordsFrom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609AssociationsRecordsFromKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.limits['2026-09'].associations.records.from.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmLimits202609AssociationsRecordsFromObjectTypeIdToKey(
  params: Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0],
) {
  return ['crm', '/crm/limits/2026-09/associations/records/{fromObjectTypeId}/to', params] as const
}

export function useGetCrmLimits202609AssociationsRecordsFromObjectTypeIdTo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>['to']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.limits)['2026-09']['associations']['records']
            >['to']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>['to']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609AssociationsRecordsFromObjectTypeIdToKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.limits)['2026-09']['associations']['records']
            >['to']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.limits['2026-09'].associations
          .records(params)
          .to.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLimits202609AssociationsRecordsFromObjectTypeIdTo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>['to']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.limits)['2026-09']['associations']['records']
            >['to']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>['to']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609AssociationsRecordsFromObjectTypeIdToKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.limits)['2026-09']['associations']['records']
            >['to']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.limits['2026-09'].associations
          .records(params)
          .to.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdKey(
  params: Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
  >[0],
) {
  return [
    'crm',
    '/crm/limits/2026-09/associations/records/{fromObjectTypeId}/{toObjectTypeId}',
    params,
    params2,
  ] as const
}

export function useGetCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.limits['2026-09'].associations
          .records(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.limits['2026-09'].associations
          .records(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmLimits202609CalculatedPropertiesKey() {
  return ['crm', '/crm/limits/2026-09/calculated-properties'] as const
}

export function useGetCrmLimits202609CalculatedProperties<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609CalculatedPropertiesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.limits['2026-09']['calculated-properties'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLimits202609CalculatedProperties<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609CalculatedPropertiesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.limits['2026-09']['calculated-properties'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmLimits202609CustomObjectTypesKey() {
  return ['crm', '/crm/limits/2026-09/custom-object-types'] as const
}

export function useGetCrmLimits202609CustomObjectTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609CustomObjectTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.limits['2026-09']['custom-object-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLimits202609CustomObjectTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609CustomObjectTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.limits['2026-09']['custom-object-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmLimits202609CustomPropertiesKey() {
  return ['crm', '/crm/limits/2026-09/custom-properties'] as const
}

export function useGetCrmLimits202609CustomProperties<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609CustomPropertiesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.limits['2026-09']['custom-properties'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLimits202609CustomProperties<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609CustomPropertiesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.limits['2026-09']['custom-properties'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmLimits202609PipelinesKey() {
  return ['crm', '/crm/limits/2026-09/pipelines'] as const
}

export function useGetCrmLimits202609Pipelines<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.limits)['2026-09']['pipelines']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609PipelinesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.limits['2026-09'].pipelines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLimits202609Pipelines<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.limits)['2026-09']['pipelines']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609PipelinesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.limits['2026-09'].pipelines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmLimits202609RecordsKey() {
  return ['crm', '/crm/limits/2026-09/records'] as const
}

export function useGetCrmLimits202609Records<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.limits)['2026-09']['records']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609RecordsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.limits['2026-09'].records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLimits202609Records<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.limits)['2026-09']['records']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLimits202609RecordsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.limits['2026-09'].records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
