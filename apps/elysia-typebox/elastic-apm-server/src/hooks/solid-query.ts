import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostIndexMutationKey() {
  return ['', '/', 'POST'] as const
}

export function getPostIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
    TError,
    { body?: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
          TError,
          { body?: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] },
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
    const mutationDefaults = getPostIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getConfigV1AgentsQueryKey(
  options: Parameters<typeof client.config.v1.agents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['config', '/config/v1/agents', keyArgs] as const
}

export function getConfigV1AgentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.v1.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.v1.agents.get>>['error'], null>,
>(options: Parameters<typeof client.config.v1.agents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.v1.agents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigV1AgentsQueryKey>
  >({
    queryKey: getConfigV1AgentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.v1.agents.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConfigV1Agents<
  TData = Extract<Awaited<ReturnType<typeof client.config.v1.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.v1.agents.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.config.v1.agents.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConfigV1AgentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.config.v1.agents.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getConfigV1AgentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostConfigV1AgentsMutationKey() {
  return ['config', '/config/v1/agents', 'POST'] as const
}

export function getPostConfigV1AgentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.config.v1.agents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.config.v1.agents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.config.v1.agents.post>[0]
      options?: Parameters<typeof client.config.v1.agents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConfigV1AgentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.config.v1.agents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConfigV1Agents<
  TError = Exclude<Awaited<ReturnType<typeof client.config.v1.agents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.config.v1.agents.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.config.v1.agents.post>[0]
            options?: Parameters<typeof client.config.v1.agents.post>[1]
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
    const mutationDefaults = getPostConfigV1AgentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getConfigV1RumAgentsQueryKey() {
  return ['config', '/config/v1/rum/agents'] as const
}

export function getConfigV1RumAgentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.config.v1.rum.agents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.v1.rum.agents.get>>['error'], null>,
>(options?: Parameters<typeof client.config.v1.rum.agents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.v1.rum.agents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigV1RumAgentsQueryKey>
  >({
    queryKey: getConfigV1RumAgentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.v1.rum.agents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConfigV1RumAgents<
  TData = Extract<
    Awaited<ReturnType<typeof client.config.v1.rum.agents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.v1.rum.agents.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.config.v1.rum.agents.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConfigV1RumAgentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.v1.rum.agents.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConfigV1RumAgentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostIntakeV2EventsMutationKey() {
  return ['intake', '/intake/v2/events', 'POST'] as const
}

export function getPostIntakeV2EventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.intake.v2.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.intake.v2.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.intake.v2.events.post>[0]
      options?: Parameters<typeof client.intake.v2.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntakeV2EventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.intake.v2.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIntakeV2Events<
  TError = Exclude<Awaited<ReturnType<typeof client.intake.v2.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.intake.v2.events.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.intake.v2.events.post>[0]
            options?: Parameters<typeof client.intake.v2.events.post>[1]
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
    const mutationDefaults = getPostIntakeV2EventsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIntakeV2RumEventsMutationKey() {
  return ['intake', '/intake/v2/rum/events', 'POST'] as const
}

export function getPostIntakeV2RumEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.intake.v2.rum.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.intake.v2.rum.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.intake.v2.rum.events.post>[0]
      options?: Parameters<typeof client.intake.v2.rum.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntakeV2RumEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.intake.v2.rum.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIntakeV2RumEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.intake.v2.rum.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.intake.v2.rum.events.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.intake.v2.rum.events.post>[0]
            options?: Parameters<typeof client.intake.v2.rum.events.post>[1]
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
    const mutationDefaults = getPostIntakeV2RumEventsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIntakeV3RumEventsMutationKey() {
  return ['intake', '/intake/v3/rum/events', 'POST'] as const
}

export function getPostIntakeV3RumEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.intake.v3.rum.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.intake.v3.rum.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.intake.v3.rum.events.post>[0]
      options?: Parameters<typeof client.intake.v3.rum.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntakeV3RumEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.intake.v3.rum.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIntakeV3RumEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.intake.v3.rum.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.intake.v3.rum.events.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.intake.v3.rum.events.post>[0]
            options?: Parameters<typeof client.intake.v3.rum.events.post>[1]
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
    const mutationDefaults = getPostIntakeV3RumEventsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOpentelemetryProtoCollectorMetricsV1MetricsServiceExportMutationKey() {
  return [
    'opentelemetry.proto.collector.metrics.v1.MetricsService',
    '/opentelemetry.proto.collector.metrics.v1.MetricsService/Export',
    'POST',
  ] as const
}

export function getPostOpentelemetryProtoCollectorMetricsV1MetricsServiceExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
      >[0]
      options?: Parameters<
        (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOpentelemetryProtoCollectorMetricsV1MetricsServiceExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'opentelemetry.proto.collector.metrics.v1.MetricsService'
      ].Export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOpentelemetryProtoCollectorMetricsV1MetricsServiceExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
            >[0]
            options?: Parameters<
              (typeof client)['opentelemetry.proto.collector.metrics.v1.MetricsService']['Export']['post']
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
      getPostOpentelemetryProtoCollectorMetricsV1MetricsServiceExportMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOpentelemetryProtoCollectorTraceV1TraceServiceExportMutationKey() {
  return [
    'opentelemetry.proto.collector.trace.v1.TraceService',
    '/opentelemetry.proto.collector.trace.v1.TraceService/Export',
    'POST',
  ] as const
}

export function getPostOpentelemetryProtoCollectorTraceV1TraceServiceExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
      >[0]
      options?: Parameters<
        (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOpentelemetryProtoCollectorTraceV1TraceServiceExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'opentelemetry.proto.collector.trace.v1.TraceService'
      ].Export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOpentelemetryProtoCollectorTraceV1TraceServiceExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
            >[0]
            options?: Parameters<
              (typeof client)['opentelemetry.proto.collector.trace.v1.TraceService']['Export']['post']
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
      getPostOpentelemetryProtoCollectorTraceV1TraceServiceExportMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOpentelemetryProtoCollectorLogsV1LogsServiceExportMutationKey() {
  return [
    'opentelemetry.proto.collector.logs.v1.LogsService',
    '/opentelemetry.proto.collector.logs.v1.LogsService/Export',
    'POST',
  ] as const
}

export function getPostOpentelemetryProtoCollectorLogsV1LogsServiceExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
      >[0]
      options?: Parameters<
        (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOpentelemetryProtoCollectorLogsV1LogsServiceExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'opentelemetry.proto.collector.logs.v1.LogsService'
      ].Export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOpentelemetryProtoCollectorLogsV1LogsServiceExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
            >[0]
            options?: Parameters<
              (typeof client)['opentelemetry.proto.collector.logs.v1.LogsService']['Export']['post']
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
      getPostOpentelemetryProtoCollectorLogsV1LogsServiceExportMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1MetricsMutationKey() {
  return ['v1', '/v1/metrics', 'POST'] as const
}

export function getPostV1MetricsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.metrics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.metrics.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.metrics.post>[0]
      options?: Parameters<typeof client.v1.metrics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.metrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1Metrics<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.metrics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.metrics.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.metrics.post>[0]
            options?: Parameters<typeof client.v1.metrics.post>[1]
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
    const mutationDefaults = getPostV1MetricsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1TracesMutationKey() {
  return ['v1', '/v1/traces', 'POST'] as const
}

export function getPostV1TracesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.traces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.traces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.traces.post>[0]
      options?: Parameters<typeof client.v1.traces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TracesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.traces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1Traces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.traces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.traces.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.traces.post>[0]
            options?: Parameters<typeof client.v1.traces.post>[1]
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
    const mutationDefaults = getPostV1TracesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1LogsMutationKey() {
  return ['v1', '/v1/logs', 'POST'] as const
}

export function getPostV1LogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.logs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.logs.post>[0]
      options?: Parameters<typeof client.v1.logs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1LogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1Logs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.logs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.logs.post>[0]
            options?: Parameters<typeof client.v1.logs.post>[1]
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
    const mutationDefaults = getPostV1LogsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
