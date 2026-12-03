import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV1CompanyAnnouncementIdKey(
  params: Parameters<typeof client.api.v1.company.announcement>[0],
) {
  return ['api', '/api/v1/company/announcement/{id}', params] as const
}

export function useGetApiV1CompanyAnnouncementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.announcement>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.company.announcement>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyAnnouncementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.announcement(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyAnnouncementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.announcement>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.company.announcement>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyAnnouncementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.announcement(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CompanyDeepsearchIsinKey() {
  return ['api', '/api/v1/company/deepsearch/isin', 'POST'] as const
}

export function usePostApiV1CompanyDeepsearchIsin<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.deepsearch.isin.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company.deepsearch.isin.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.company.deepsearch.isin.post>[0]
      options?: Parameters<typeof client.api.v1.company.deepsearch.isin.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CompanyDeepsearchIsinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.company.deepsearch.isin.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.company.deepsearch.isin.post>[0]
        options?: Parameters<typeof client.api.v1.company.deepsearch.isin.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.company.deepsearch.isin.post>[0]
            options?: Parameters<typeof client.api.v1.company.deepsearch.isin.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.company.deepsearch.isin.post(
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

export function getGetApiV1CompanyDeepsearchLeiNumberKey(
  params: Parameters<typeof client.api.v1.company.deepsearch.lei>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company/deepsearch/lei/{number}', params, keyArgs] as const
}

export function useGetApiV1CompanyDeepsearchLeiNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.deepsearch.lei>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyDeepsearchLeiNumberKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.deepsearch
          .lei(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyDeepsearchLeiNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.deepsearch.lei>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyDeepsearchLeiNumberKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.deepsearch
          .lei(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompanyDeepsearchNameCountryNameKey(
  params: Parameters<typeof client.api.v1.company.deepsearch.name>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.name>>[0],
) {
  return ['api', '/api/v1/company/deepsearch/name/{country}/{name}', params, params2] as const
}

export function useGetApiV1CompanyDeepsearchNameCountryName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.deepsearch.name>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.name>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyDeepsearchNameCountryNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.deepsearch
          .name(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyDeepsearchNameCountryName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.deepsearch.name>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.name>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyDeepsearchNameCountryNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.deepsearch
          .name(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompanyDeepsearchNumberCountryNumberKey(
  params: Parameters<typeof client.api.v1.company.deepsearch.number>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.number>>[0],
) {
  return ['api', '/api/v1/company/deepsearch/number/{country}/{number}', params, params2] as const
}

export function useGetApiV1CompanyDeepsearchNumberCountryNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.deepsearch.number>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.number>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyDeepsearchNumberCountryNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.deepsearch
          .number(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyDeepsearchNumberCountryNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.deepsearch.number>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.number>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyDeepsearchNumberCountryNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.deepsearch
          .number(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompanyMonitoringChangeTypesKey() {
  return ['api', '/api/v1/company/monitoring/changeTypes'] as const
}

export function useGetApiV1CompanyMonitoringChangeTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.company.monitoring.changeTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyMonitoringChangeTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.company.monitoring.changeTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyMonitoringChangeTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.company.monitoring.changeTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyMonitoringChangeTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.company.monitoring.changeTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompanyMonitoringListKey() {
  return ['api', '/api/v1/company/monitoring/list'] as const
}

export function useGetApiV1CompanyMonitoringList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.company.monitoring.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyMonitoringListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.monitoring.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyMonitoringList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.company.monitoring.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyMonitoringListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.monitoring.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompanyMonitoringListIdKey(
  params: Parameters<typeof client.api.v1.company.monitoring.list>[0],
) {
  return ['api', '/api/v1/company/monitoring/list/{id}', params] as const
}

export function useGetApiV1CompanyMonitoringListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.monitoring.list>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyMonitoringListIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.monitoring
          .list(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyMonitoringListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.monitoring.list>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyMonitoringListIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.monitoring
          .list(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CompanyMonitoringRegisterIdKey() {
  return ['api', '/api/v1/company/monitoring/register/{id}', 'POST'] as const
}

export function usePostApiV1CompanyMonitoringRegisterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.monitoring.register>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.company.monitoring.register>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CompanyMonitoringRegisterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.company.monitoring.register>['post']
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
              ReturnType<typeof client.api.v1.company.monitoring.register>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.company.monitoring.register>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.company.monitoring
          .register(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1CompanyMonitoringUnregisterIdKey() {
  return ['api', '/api/v1/company/monitoring/unregister/{id}', 'POST'] as const
}

export function usePostApiV1CompanyMonitoringUnregisterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.monitoring.unregister>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CompanyMonitoringUnregisterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']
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
              ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.company.monitoring
          .unregister(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CompanyNotificationListKey() {
  return ['api', '/api/v1/company/notification/list'] as const
}

export function useGetApiV1CompanyNotificationList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.company.notification.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyNotificationListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.notification.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyNotificationList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.company.notification.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyNotificationListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.notification.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompanyNotificationListIdKey(
  params: Parameters<typeof client.api.v1.company.notification.list>[0],
) {
  return ['api', '/api/v1/company/notification/list/{id}', params] as const
}

export function useGetApiV1CompanyNotificationListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.notification.list>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.company.notification.list>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyNotificationListIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.notification
          .list(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyNotificationListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.notification.list>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.company.notification.list>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyNotificationListIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.notification
          .list(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CompanyNotificationRegisterIdKey() {
  return ['api', '/api/v1/company/notification/register/{id}', 'POST'] as const
}

export function usePostApiV1CompanyNotificationRegisterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.notification.register>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.notification.register>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.register>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.company.notification.register>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.company.notification.register>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CompanyNotificationRegisterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.register>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.company.notification.register>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.company.notification.register>['post']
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
              ReturnType<typeof client.api.v1.company.notification.register>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.company.notification.register>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.company.notification
          .register(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1CompanyNotificationUnregisterIdKey() {
  return ['api', '/api/v1/company/notification/unregister/{id}', 'POST'] as const
}

export function usePostApiV1CompanyNotificationUnregisterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.notification.unregister>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.notification.unregister>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.company.notification.unregister>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.company.notification.unregister>['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.company.notification.unregister>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CompanyNotificationUnregisterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.company.notification.unregister>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.company.notification.unregister>['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.company.notification.unregister>['post']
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
              ReturnType<typeof client.api.v1.company.notification.unregister>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.company.notification.unregister>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.company.notification
          .unregister(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CompanySearchNameCountryNameKey(
  params: Parameters<typeof client.api.v1.company.search.name>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.search.name>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company/search/name/{country}/{name}', params, params2, keyArgs] as const
}

export function useGetApiV1CompanySearchNameCountryName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search.name>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.search.name>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanySearchNameCountryNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.search
          .name(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanySearchNameCountryName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search.name>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.search.name>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanySearchNameCountryNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.search
          .name(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompanySearchNumberCountryNumberKey(
  params: Parameters<typeof client.api.v1.company.search.number>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.search.number>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/company/search/number/{country}/{number}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1CompanySearchNumberCountryNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search.number>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.search.number>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanySearchNumberCountryNumberKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.search
          .number(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanySearchNumberCountryNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search.number>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.search.number>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanySearchNumberCountryNumberKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.search
          .number(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CompanySearchCountryKey() {
  return ['api', '/api/v1/company/search/{country}', 'POST'] as const
}

export function usePostApiV1CompanySearchCountry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.company.search>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.company.search>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CompanySearchCountryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.company.search>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.company.search>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.company.search>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.company.search>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.company
          .search(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CompanyIdAnnouncementsKey(
  params: Parameters<typeof client.api.v1.company>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.company>['announcements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company/{id}/announcements', params, keyArgs] as const
}

export function useGetApiV1CompanyIdAnnouncements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.company>['announcements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyIdAnnouncementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company(params).announcements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyIdAnnouncements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.company>['announcements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyIdAnnouncementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company(params).announcements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompanyIdSuperCountryKey(
  params: Parameters<typeof client.api.v1.company>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company>['super']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company/{id}/super/{country}', params, params2, keyArgs] as const
}

export function useGetApiV1CompanyIdSuperCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company>['super']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyIdSuperCountryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .company(params)
          .super(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyIdSuperCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company>['super']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyIdSuperCountryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .company(params)
          .super(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompanyIdDatasetKey(
  params: Parameters<typeof client.api.v1.company>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company/{id}/{dataset}', params, params2, keyArgs] as const
}

export function useGetApiV1CompanyIdDataset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyIdDatasetKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyIdDataset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyIdDatasetKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EinVerificationBasicCheckKey(
  options: Parameters<(typeof client.api.v1)['ein-verification']['basic-check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/ein-verification/basic-check', keyArgs] as const
}

export function useGetApiV1EinVerificationBasicCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['ein-verification']['basic-check']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EinVerificationBasicCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['ein-verification']['basic-check'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EinVerificationBasicCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['ein-verification']['basic-check']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EinVerificationBasicCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['ein-verification']['basic-check'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EinVerificationComprehensiveCheckKey(
  options: Parameters<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/ein-verification/comprehensive-check', keyArgs] as const
}

export function useGetApiV1EinVerificationComprehensiveCheck<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EinVerificationComprehensiveCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['ein-verification']['comprehensive-check'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EinVerificationComprehensiveCheck<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EinVerificationComprehensiveCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['ein-verification']['comprehensive-check'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EinVerificationLookupKey(
  options: Parameters<(typeof client.api.v1)['ein-verification']['lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/ein-verification/lookup', keyArgs] as const
}

export function useGetApiV1EinVerificationLookup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['ein-verification']['lookup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EinVerificationLookupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['ein-verification'].lookup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EinVerificationLookup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['ein-verification']['lookup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EinVerificationLookupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['ein-verification'].lookup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1IbanVerificationCheckIbanKey() {
  return ['api', '/api/v1/iban-verification/check-iban', 'POST'] as const
}

export function usePostApiV1IbanVerificationCheckIban<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['iban-verification']['check-iban']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['iban-verification']['check-iban']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['iban-verification']['check-iban']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['iban-verification']['check-iban']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1IbanVerificationCheckIbanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['iban-verification']['check-iban']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['iban-verification']['check-iban']['post']>[0]
        options?: Parameters<(typeof client.api.v1)['iban-verification']['check-iban']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['iban-verification']['check-iban']['post']>[0]
            options?: Parameters<
              (typeof client.api.v1)['iban-verification']['check-iban']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['iban-verification']['check-iban'].post(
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

export function getPostApiV1IbanVerificationComprehensiveCheckIbanKey() {
  return ['api', '/api/v1/iban-verification/comprehensive-check-iban', 'POST'] as const
}

export function usePostApiV1IbanVerificationComprehensiveCheckIban<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
      >[0]
      options?: Parameters<
        (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1IbanVerificationComprehensiveCheckIbanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
        >[0]
        options?: Parameters<
          (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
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
              (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['iban-verification'][
          'comprehensive-check-iban'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NifVerificationBasicCheckCountryKey() {
  return ['api', '/api/v1/nif-verification/basic-check/{country}', 'POST'] as const
}

export function usePostApiV1NifVerificationBasicCheckCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['nif-verification']['basic-check']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NifVerificationBasicCheckCountryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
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
              ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['nif-verification']
          ['basic-check'](params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NifVerificationComprehensiveCheckCountryKey() {
  return ['api', '/api/v1/nif-verification/comprehensive-check/{country}', 'POST'] as const
}

export function usePostApiV1NifVerificationComprehensiveCheckCountry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['nif-verification']['comprehensive-check']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NifVerificationComprehensiveCheckCountryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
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
              ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['nif-verification']
          ['comprehensive-check'](params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PepsanctionMonitorListKey() {
  return ['api', '/api/v1/pepsanction/monitor/list'] as const
}

export function useGetApiV1PepsanctionMonitorList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.pepsanction.monitor.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PepsanctionMonitorListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.pepsanction.monitor.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PepsanctionMonitorList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.pepsanction.monitor.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PepsanctionMonitorListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.pepsanction.monitor.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PepsanctionMonitorUnregisterIdKey() {
  return ['api', '/api/v1/pepsanction/monitor/unregister/{id}', 'POST'] as const
}

export function usePostApiV1PepsanctionMonitorUnregisterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.pepsanction.monitor.unregister>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PepsanctionMonitorUnregisterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']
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
              ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.pepsanction.monitor
          .unregister(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1PepsanctionMonitorUpdateIdKey() {
  return ['api', '/api/v1/pepsanction/monitor/update/{id}', 'POST'] as const
}

export function usePostApiV1PepsanctionMonitorUpdateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.pepsanction.monitor.update>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PepsanctionMonitorUpdateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.pepsanction.monitor
          .update(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1PepsanctionOrderTypeSearchKey() {
  return ['api', '/api/v1/pepsanction/order/{type}/{search}', 'POST'] as const
}

export function usePostApiV1PepsanctionOrderTypeSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.pepsanction.order>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.pepsanction.order>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PepsanctionOrderTypeSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']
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
              ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.pepsanction
          .order(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PepsanctionRetrieveIdKey(
  params: Parameters<typeof client.api.v1.pepsanction.retrieve>[0],
) {
  return ['api', '/api/v1/pepsanction/retrieve/{id}', params] as const
}

export function useGetApiV1PepsanctionRetrieveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.pepsanction.retrieve>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PepsanctionRetrieveIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.pepsanction.retrieve(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PepsanctionRetrieveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.pepsanction.retrieve>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PepsanctionRetrieveIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.pepsanction.retrieve(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ProductAvailabilitySkuSubjectIdKey(
  params: Parameters<typeof client.api.v1.product.availability>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.availability>>[0],
) {
  return ['api', '/api/v1/product/availability/{sku}/{subjectId}', params, params2] as const
}

export function useGetApiV1ProductAvailabilitySkuSubjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.availability>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.availability>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductAvailabilitySkuSubjectIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.product
          .availability(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProductAvailabilitySkuSubjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.availability>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.availability>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductAvailabilitySkuSubjectIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.product
          .availability(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ProductCatalogCountryKey(
  params: Parameters<typeof client.api.v1.product.catalog>[0],
) {
  return ['api', '/api/v1/product/catalog/{country}', params] as const
}

export function useGetApiV1ProductCatalogCountry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.catalog>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.product.catalog>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductCatalogCountryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.product.catalog(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProductCatalogCountry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.catalog>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.product.catalog>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductCatalogCountryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.product.catalog(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ProductNotifierNotifierIdKey(
  params: Parameters<typeof client.api.v1.product.notifier>[0],
) {
  return ['api', '/api/v1/product/notifier/{notifierId}', params] as const
}

export function useGetApiV1ProductNotifierNotifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.notifier>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.product.notifier>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductNotifierNotifierIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.product.notifier(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProductNotifierNotifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.notifier>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.product.notifier>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductNotifierNotifierIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.product.notifier(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ProductNotifierOrderIdTypeUriKey() {
  return ['api', '/api/v1/product/notifier/{orderId}/{type}/{uri}', 'POST'] as const
}

export function usePostApiV1ProductNotifierOrderIdTypeUri<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.notifier>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.notifier>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ProductNotifierOrderIdTypeUriKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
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
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.product
          .notifier(params)(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ProductOrderConciergeKey() {
  return ['api', '/api/v1/product/order/concierge', 'POST'] as const
}

export function usePostApiV1ProductOrderConcierge<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.product.order.concierge.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.product.order.concierge.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.product.order.concierge.post>[0]
      options?: Parameters<typeof client.api.v1.product.order.concierge.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ProductOrderConciergeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.product.order.concierge.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.product.order.concierge.post>[0]
        options?: Parameters<typeof client.api.v1.product.order.concierge.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.product.order.concierge.post>[0]
            options?: Parameters<typeof client.api.v1.product.order.concierge.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.product.order.concierge.post(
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

export function getPostApiV1ProductOrderUboKey() {
  return ['api', '/api/v1/product/order/ubo', 'POST'] as const
}

export function usePostApiV1ProductOrderUbo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.product.order.ubo.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.product.order.ubo.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.product.order.ubo.post>[0]
      options?: Parameters<typeof client.api.v1.product.order.ubo.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ProductOrderUboKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.product.order.ubo.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.product.order.ubo.post>[0]
        options?: Parameters<typeof client.api.v1.product.order.ubo.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.product.order.ubo.post>[0]
            options?: Parameters<typeof client.api.v1.product.order.ubo.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.product.order.ubo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ProductOrderSkuOptionSubjectIdKey() {
  return ['api', '/api/v1/product/order/{sku}/{option}/{subjectId}', 'POST'] as const
}

export function usePostApiV1ProductOrderSkuOptionSubjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.order>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.order>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ProductOrderSkuOptionSubjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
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
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.product
          .order(params)(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ProductOrderSkuSubjectIdKey() {
  return ['api', '/api/v1/product/order/{sku}/{subjectId}', 'POST'] as const
}

export function usePostApiV1ProductOrderSkuSubjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.order>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.order>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ProductOrderSkuSubjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.product
          .order(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ProductSearchSubjectIdKey(
  params: Parameters<typeof client.api.v1.product.search>[0],
) {
  return ['api', '/api/v1/product/search/{subjectId}', params] as const
}

export function useGetApiV1ProductSearchSubjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.product.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductSearchSubjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.product.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProductSearchSubjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.product.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductSearchSubjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.product.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ProductStatusOrderIdKey(
  params: Parameters<typeof client.api.v1.product.status>[0],
) {
  return ['api', '/api/v1/product/status/{orderId}', params] as const
}

export function useGetApiV1ProductStatusOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.status>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.product.status>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductStatusOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.product.status(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProductStatusOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.status>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.product.status>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductStatusOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.product.status(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ProductUpdateActionOrderIdKey() {
  return ['api', '/api/v1/product/update/{action}/{orderId}', 'POST'] as const
}

export function usePostApiV1ProductUpdateActionOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.update>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.update>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ProductUpdateActionOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.product
          .update(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ProductOrderIdKey(params: Parameters<typeof client.api.v1.product>[0]) {
  return ['api', '/api/v1/product/{orderId}', params] as const
}

export function useGetApiV1ProductOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.product>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.product(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProductOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.product>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.product(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SystemCountriesKey() {
  return ['api', '/api/v1/system/countries'] as const
}

export function useGetApiV1SystemCountries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.countries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.system.countries.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.system.countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SystemCountriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.system.countries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.system.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SystemCountries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.countries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.system.countries.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.system.countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SystemCountriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.system.countries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.system.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SystemHealthKey() {
  return ['api', '/api/v1/system/health'] as const
}

export function useGetApiV1SystemHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.system.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.system.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SystemHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.system.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.system.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SystemHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.system.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.system.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SystemHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.system.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.system.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SystemPricelistKey() {
  return ['api', '/api/v1/system/pricelist'] as const
}

export function useGetApiV1SystemPricelist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.system.pricelist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SystemPricelistKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.system.pricelist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SystemPricelist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.system.pricelist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SystemPricelistKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.system.pricelist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TinVerificationBasicCheckKey(
  options: Parameters<(typeof client.api.v1)['tin-verification']['basic-check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tin-verification/basic-check', keyArgs] as const
}

export function useGetApiV1TinVerificationBasicCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['tin-verification']['basic-check']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TinVerificationBasicCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['tin-verification']['basic-check'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TinVerificationBasicCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['tin-verification']['basic-check']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TinVerificationBasicCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['tin-verification']['basic-check'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TinVerificationComprehensiveCheckKey(
  options: Parameters<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tin-verification/comprehensive-check', keyArgs] as const
}

export function useGetApiV1TinVerificationComprehensiveCheck<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TinVerificationComprehensiveCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['tin-verification']['comprehensive-check'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TinVerificationComprehensiveCheck<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TinVerificationComprehensiveCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['tin-verification']['comprehensive-check'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TinVerificationNameLookupKey(
  options: Parameters<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tin-verification/name-lookup', keyArgs] as const
}

export function useGetApiV1TinVerificationNameLookup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TinVerificationNameLookupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['tin-verification']['name-lookup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TinVerificationNameLookup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TinVerificationNameLookupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['tin-verification']['name-lookup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VatVerificationBasicCheckCountryKey() {
  return ['api', '/api/v1/vat-verification/basic-check/{country}', 'POST'] as const
}

export function usePostApiV1VatVerificationBasicCheckCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['vat-verification']['basic-check']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VatVerificationBasicCheckCountryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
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
              ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['vat-verification']
          ['basic-check'](params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VatVerificationComprehensiveCheckCountryKey() {
  return ['api', '/api/v1/vat-verification/comprehensive-check/{country}', 'POST'] as const
}

export function usePostApiV1VatVerificationComprehensiveCheckCountry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['vat-verification']['comprehensive-check']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VatVerificationComprehensiveCheckCountryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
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
              ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['vat-verification']
          ['comprehensive-check'](params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VatVerificationLeveltwoCheckCountryKey() {
  return ['api', '/api/v1/vat-verification/leveltwo-check/{country}', 'POST'] as const
}

export function usePostApiV1VatVerificationLeveltwoCheckCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['vat-verification']['leveltwo-check']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VatVerificationLeveltwoCheckCountryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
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
              ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['vat-verification']
          ['leveltwo-check'](params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VatVerificationLookupCountryKey() {
  return ['api', '/api/v1/vat-verification/lookup/{country}', 'POST'] as const
}

export function usePostApiV1VatVerificationLookupCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['vat-verification']['lookup']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VatVerificationLookupCountryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']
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
              ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['vat-verification']
          .lookup(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
