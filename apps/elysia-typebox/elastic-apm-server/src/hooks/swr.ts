import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getConfigKey() {
  return ['config'] as const
}

export function getIntakeKey() {
  return ['intake'] as const
}

export function getOpentelemetryProtoCollectorLogsV1LogsServiceKey() {
  return ['opentelemetry.proto.collector.logs.v1.LogsService'] as const
}

export function getOpentelemetryProtoCollectorMetricsV1MetricsServiceKey() {
  return ['opentelemetry.proto.collector.metrics.v1.MetricsService'] as const
}

export function getOpentelemetryProtoCollectorTraceV1TraceServiceKey() {
  return ['opentelemetry.proto.collector.trace.v1.TraceService'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getGetIndexKey() {
  return ['', '/'] as const
}

export function useGetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndexKey() {
  return ['', '/', 'POST'] as const
}

export function usePostIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
    TError,
    Key,
    { body?: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
      TError,
      Key,
      { body?: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.post>[0]
            options?: Parameters<typeof client.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConfigV1AgentsKey(
  options: Parameters<typeof client.config.v1.agents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['config', '/config/v1/agents', keyArgs] as const
}

export function useGetConfigV1Agents<
  TError = Exclude<Awaited<ReturnType<typeof client.config.v1.agents.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.v1.agents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.config.v1.agents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfigV1AgentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.config.v1.agents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.v1.agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfigV1Agents<
  TError = Exclude<Awaited<ReturnType<typeof client.config.v1.agents.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.v1.agents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.config.v1.agents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfigV1AgentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.config.v1.agents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.v1.agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConfigV1AgentsKey() {
  return ['config', '/config/v1/agents', 'POST'] as const
}

export function usePostConfigV1Agents<
  TError = Exclude<Awaited<ReturnType<typeof client.config.v1.agents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.v1.agents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.config.v1.agents.post>[0]
      options?: Parameters<typeof client.config.v1.agents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConfigV1AgentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.config.v1.agents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.config.v1.agents.post>[0]
        options?: Parameters<typeof client.config.v1.agents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.config.v1.agents.post>[0]
            options?: Parameters<typeof client.config.v1.agents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.config.v1.agents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConfigV1RumAgentsKey() {
  return ['config', '/config/v1/rum/agents'] as const
}

export function useGetConfigV1RumAgents<
  TError = Exclude<Awaited<ReturnType<typeof client.config.v1.rum.agents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.v1.rum.agents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.v1.rum.agents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigV1RumAgentsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.config.v1.rum.agents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.v1.rum.agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfigV1RumAgents<
  TError = Exclude<Awaited<ReturnType<typeof client.config.v1.rum.agents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.v1.rum.agents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.v1.rum.agents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigV1RumAgentsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.config.v1.rum.agents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.v1.rum.agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIntakeV2EventsKey() {
  return ['intake', '/intake/v2/events', 'POST'] as const
}

export function usePostIntakeV2Events<
  TError = Exclude<Awaited<ReturnType<typeof client.intake.v2.events.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.intake.v2.events.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.intake.v2.events.post>[0]
      options?: Parameters<typeof client.intake.v2.events.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntakeV2EventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.intake.v2.events.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.intake.v2.events.post>[0]
        options?: Parameters<typeof client.intake.v2.events.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.intake.v2.events.post>[0]
            options?: Parameters<typeof client.intake.v2.events.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.intake.v2.events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIntakeV2RumEventsKey() {
  return ['intake', '/intake/v2/rum/events', 'POST'] as const
}

export function usePostIntakeV2RumEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.intake.v2.rum.events.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.intake.v2.rum.events.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.intake.v2.rum.events.post>[0]
      options?: Parameters<typeof client.intake.v2.rum.events.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntakeV2RumEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.intake.v2.rum.events.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.intake.v2.rum.events.post>[0]
        options?: Parameters<typeof client.intake.v2.rum.events.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.intake.v2.rum.events.post>[0]
            options?: Parameters<typeof client.intake.v2.rum.events.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.intake.v2.rum.events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIntakeV3RumEventsKey() {
  return ['intake', '/intake/v3/rum/events', 'POST'] as const
}

export function usePostIntakeV3RumEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.intake.v3.rum.events.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.intake.v3.rum.events.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.intake.v3.rum.events.post>[0]
      options?: Parameters<typeof client.intake.v3.rum.events.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntakeV3RumEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.intake.v3.rum.events.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.intake.v3.rum.events.post>[0]
        options?: Parameters<typeof client.intake.v3.rum.events.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.intake.v3.rum.events.post>[0]
            options?: Parameters<typeof client.intake.v3.rum.events.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.intake.v3.rum.events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOpentelemetryProtoCollectorMetricsV1MetricsServiceExportKey() {
  return [
    'opentelemetry.proto.collector.metrics.v1.MetricsService',
    '/opentelemetry.proto.collector.metrics.v1.MetricsService/Export',
    'POST',
  ] as const
}

export function usePostOpentelemetryProtoCollectorMetricsV1MetricsServiceExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
      >[0]
      options?: Parameters<
        (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOpentelemetryProtoCollectorMetricsV1MetricsServiceExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
        >[0]
        options?: Parameters<
          (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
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
              (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
            >[0]
            options?: Parameters<
              (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'opentelemetry.proto.collector.metrics.v1.MetricsService'
        ].Export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOpentelemetryProtoCollectorTraceV1TraceServiceExportKey() {
  return [
    'opentelemetry.proto.collector.trace.v1.TraceService',
    '/opentelemetry.proto.collector.trace.v1.TraceService/Export',
    'POST',
  ] as const
}

export function usePostOpentelemetryProtoCollectorTraceV1TraceServiceExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
      >[0]
      options?: Parameters<
        (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOpentelemetryProtoCollectorTraceV1TraceServiceExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
        >[0]
        options?: Parameters<
          (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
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
              (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
            >[0]
            options?: Parameters<
              (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'opentelemetry.proto.collector.trace.v1.TraceService'
        ].Export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOpentelemetryProtoCollectorLogsV1LogsServiceExportKey() {
  return [
    'opentelemetry.proto.collector.logs.v1.LogsService',
    '/opentelemetry.proto.collector.logs.v1.LogsService/Export',
    'POST',
  ] as const
}

export function usePostOpentelemetryProtoCollectorLogsV1LogsServiceExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
      >[0]
      options?: Parameters<
        (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOpentelemetryProtoCollectorLogsV1LogsServiceExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
        >[0]
        options?: Parameters<
          (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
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
              (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
            >[0]
            options?: Parameters<
              (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'opentelemetry.proto.collector.logs.v1.LogsService'
        ].Export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1MetricsKey() {
  return ['v1', '/v1/metrics', 'POST'] as const
}

export function usePostV1Metrics<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.metrics.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.metrics.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.metrics.post>[0]
      options?: Parameters<typeof client.v1.metrics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.metrics.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.metrics.post>[0]
        options?: Parameters<typeof client.v1.metrics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.metrics.post>[0]
            options?: Parameters<typeof client.v1.metrics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.metrics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TracesKey() {
  return ['v1', '/v1/traces', 'POST'] as const
}

export function usePostV1Traces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.traces.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.traces.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.traces.post>[0]
      options?: Parameters<typeof client.v1.traces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TracesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.traces.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.traces.post>[0]
        options?: Parameters<typeof client.v1.traces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.traces.post>[0]
            options?: Parameters<typeof client.v1.traces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.traces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1LogsKey() {
  return ['v1', '/v1/logs', 'POST'] as const
}

export function usePostV1Logs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.logs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.logs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.logs.post>[0]
      options?: Parameters<typeof client.v1.logs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1LogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.logs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.logs.post>[0]
        options?: Parameters<typeof client.v1.logs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.logs.post>[0]
            options?: Parameters<typeof client.v1.logs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.logs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
