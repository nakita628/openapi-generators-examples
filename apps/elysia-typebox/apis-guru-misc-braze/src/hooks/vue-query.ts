import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getCampaignsKey() {
  return ['campaigns'] as const
}

export function getCanvasKey() {
  return ['canvas'] as const
}

export function getContentBlocksKey() {
  return ['content_blocks'] as const
}

export function getEmailKey() {
  return ['email'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFeedKey() {
  return ['feed'] as const
}

export function getKpiKey() {
  return ['kpi'] as const
}

export function getMessagesKey() {
  return ['messages'] as const
}

export function getSegmentsKey() {
  return ['segments'] as const
}

export function getSendsKey() {
  return ['sends'] as const
}

export function getSessionsKey() {
  return ['sessions'] as const
}

export function getSubscriptionKey() {
  return ['subscription'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getCampaignsDataSeriesQueryKey(
  options?: Parameters<typeof client.campaigns.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaigns', '/campaigns/data_series', keyArgs] as const
}

export function getCampaignsDataSeriesQueryOptions(
  options?: Parameters<typeof client.campaigns.data_series.get>[0],
) {
  return {
    queryKey: getCampaignsDataSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.campaigns.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCampaignsDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.campaigns.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.campaigns.data_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.campaigns.data_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCampaignsDataSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaigns.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCampaignsDataSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.campaigns.data_series.get({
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

export function getCampaignsDetailsQueryKey(
  options?: Parameters<typeof client.campaigns.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaigns', '/campaigns/details', keyArgs] as const
}

export function getCampaignsDetailsQueryOptions(
  options?: Parameters<typeof client.campaigns.details.get>[0],
) {
  return {
    queryKey: getCampaignsDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.campaigns.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCampaignsDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.campaigns.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.campaigns.details.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.campaigns.details.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCampaignsDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaigns.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCampaignsDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.campaigns.details.get({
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

export function getCampaignsListQueryKey(
  options?: Parameters<typeof client.campaigns.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaigns', '/campaigns/list', keyArgs] as const
}

export function getCampaignsListQueryOptions(
  options?: Parameters<typeof client.campaigns.list.get>[0],
) {
  return {
    queryKey: getCampaignsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.campaigns.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCampaignsList<
  TData = Extract<Awaited<ReturnType<typeof client.campaigns.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.campaigns.list.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.campaigns.list.get>>, { error: null }>['data'],
          ReturnType<typeof getCampaignsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaigns.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCampaignsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.campaigns.list.get({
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

export function getCanvasDataSeriesQueryKey(
  options?: Parameters<typeof client.canvas.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['canvas', '/canvas/data_series', keyArgs] as const
}

export function getCanvasDataSeriesQueryOptions(
  options?: Parameters<typeof client.canvas.data_series.get>[0],
) {
  return {
    queryKey: getCanvasDataSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.canvas.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCanvasDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.canvas.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.canvas.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.canvas.data_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.canvas.data_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCanvasDataSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.canvas.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCanvasDataSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.canvas.data_series.get({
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

export function getCanvasDataSummaryQueryKey(
  options?: Parameters<typeof client.canvas.data_summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['canvas', '/canvas/data_summary', keyArgs] as const
}

export function getCanvasDataSummaryQueryOptions(
  options?: Parameters<typeof client.canvas.data_summary.get>[0],
) {
  return {
    queryKey: getCanvasDataSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.canvas.data_summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCanvasDataSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.canvas.data_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.canvas.data_summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.canvas.data_summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.canvas.data_summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCanvasDataSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.canvas.data_summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCanvasDataSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.canvas.data_summary.get({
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

export function getCanvasDetailsQueryKey(
  options?: Parameters<typeof client.canvas.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['canvas', '/canvas/details', keyArgs] as const
}

export function getCanvasDetailsQueryOptions(
  options?: Parameters<typeof client.canvas.details.get>[0],
) {
  return {
    queryKey: getCanvasDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.canvas.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCanvasDetails<
  TData = Extract<Awaited<ReturnType<typeof client.canvas.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.canvas.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.canvas.details.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.canvas.details.get>>, { error: null }>['data'],
          ReturnType<typeof getCanvasDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.canvas.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCanvasDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.canvas.details.get({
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

export function getCanvasListQueryKey(options?: Parameters<typeof client.canvas.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['canvas', '/canvas/list', keyArgs] as const
}

export function getCanvasListQueryOptions(options?: Parameters<typeof client.canvas.list.get>[0]) {
  return {
    queryKey: getCanvasListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.canvas.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCanvasList<
  TData = Extract<Awaited<ReturnType<typeof client.canvas.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.canvas.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.canvas.list.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.canvas.list.get>>, { error: null }>['data'],
          ReturnType<typeof getCanvasListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.canvas.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCanvasListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.canvas.list.get({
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

export function getPostCanvasTriggerScheduleCreateMutationKey() {
  return ['canvas', '/canvas/trigger/schedule/create', 'POST'] as const
}

export function getPostCanvasTriggerScheduleCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.canvas.trigger.schedule.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.canvas.trigger.schedule.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.canvas.trigger.schedule.create.post>[0]
      options?: Parameters<typeof client.canvas.trigger.schedule.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCanvasTriggerScheduleCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.canvas.trigger.schedule.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCanvasTriggerScheduleCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.canvas.trigger.schedule.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.canvas.trigger.schedule.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.canvas.trigger.schedule.create.post>[0]
            options?: Parameters<typeof client.canvas.trigger.schedule.create.post>[1]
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
  const mutationDefaults = getPostCanvasTriggerScheduleCreateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContentBlocksInfoQueryKey(
  options?: Parameters<typeof client.content_blocks.info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['content_blocks', '/content_blocks/info', keyArgs] as const
}

export function getContentBlocksInfoQueryOptions(
  options?: Parameters<typeof client.content_blocks.info.get>[0],
) {
  return {
    queryKey: getContentBlocksInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.content_blocks.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContentBlocksInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.content_blocks.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content_blocks.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.content_blocks.info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.content_blocks.info.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContentBlocksInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content_blocks.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContentBlocksInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.content_blocks.info.get({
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

export function getContentBlocksListQueryKey(
  options?: Parameters<typeof client.content_blocks.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['content_blocks', '/content_blocks/list', keyArgs] as const
}

export function getContentBlocksListQueryOptions(
  options?: Parameters<typeof client.content_blocks.list.get>[0],
) {
  return {
    queryKey: getContentBlocksListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.content_blocks.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContentBlocksList<
  TData = Extract<
    Awaited<ReturnType<typeof client.content_blocks.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content_blocks.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.content_blocks.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.content_blocks.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContentBlocksListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content_blocks.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContentBlocksListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.content_blocks.list.get({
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

export function getEmailHardBouncesQueryKey(
  options?: Parameters<typeof client.email.hard_bounces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['email', '/email/hard_bounces', keyArgs] as const
}

export function getEmailHardBouncesQueryOptions(
  options?: Parameters<typeof client.email.hard_bounces.get>[0],
) {
  return {
    queryKey: getEmailHardBouncesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.email.hard_bounces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmailHardBounces<
  TData = Extract<
    Awaited<ReturnType<typeof client.email.hard_bounces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.email.hard_bounces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.email.hard_bounces.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.email.hard_bounces.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailHardBouncesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.email.hard_bounces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailHardBouncesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.email.hard_bounces.get({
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

export function getEmailUnsubscribesQueryKey(
  options?: Parameters<typeof client.email.unsubscribes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['email', '/email/unsubscribes', keyArgs] as const
}

export function getEmailUnsubscribesQueryOptions(
  options?: Parameters<typeof client.email.unsubscribes.get>[0],
) {
  return {
    queryKey: getEmailUnsubscribesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.email.unsubscribes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmailUnsubscribes<
  TData = Extract<
    Awaited<ReturnType<typeof client.email.unsubscribes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.email.unsubscribes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.email.unsubscribes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.email.unsubscribes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailUnsubscribesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.email.unsubscribes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailUnsubscribesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.email.unsubscribes.get({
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

export function getEventsDataSeriesQueryKey(
  options?: Parameters<typeof client.events.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/data_series', keyArgs] as const
}

export function getEventsDataSeriesQueryOptions(
  options?: Parameters<typeof client.events.data_series.get>[0],
) {
  return {
    queryKey: getEventsDataSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.events.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.events.data_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.events.data_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsDataSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsDataSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.data_series.get({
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

export function getEventsListQueryKey(options?: Parameters<typeof client.events.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/list', keyArgs] as const
}

export function getEventsListQueryOptions(options?: Parameters<typeof client.events.list.get>[0]) {
  return {
    queryKey: getEventsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsList<
  TData = Extract<Awaited<ReturnType<typeof client.events.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.list.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.list.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.list.get({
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

export function getFeedDataSeriesQueryKey(
  options?: Parameters<typeof client.feed.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feed', '/feed/data_series', keyArgs] as const
}

export function getFeedDataSeriesQueryOptions(
  options?: Parameters<typeof client.feed.data_series.get>[0],
) {
  return {
    queryKey: getFeedDataSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.feed.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFeedDataSeries<
  TData = Extract<Awaited<ReturnType<typeof client.feed.data_series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feed.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.feed.data_series.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.feed.data_series.get>>, { error: null }>['data'],
          ReturnType<typeof getFeedDataSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feed.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeedDataSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.feed.data_series.get({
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

export function getFeedDetailsQueryKey(options?: Parameters<typeof client.feed.details.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feed', '/feed/details', keyArgs] as const
}

export function getFeedDetailsQueryOptions(
  options?: Parameters<typeof client.feed.details.get>[0],
) {
  return {
    queryKey: getFeedDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.feed.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFeedDetails<
  TData = Extract<Awaited<ReturnType<typeof client.feed.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feed.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.feed.details.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.feed.details.get>>, { error: null }>['data'],
          ReturnType<typeof getFeedDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feed.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeedDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.feed.details.get({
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

export function getFeedListQueryKey(options?: Parameters<typeof client.feed.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feed', '/feed/list', keyArgs] as const
}

export function getFeedListQueryOptions(options?: Parameters<typeof client.feed.list.get>[0]) {
  return {
    queryKey: getFeedListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.feed.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFeedList<
  TData = Extract<Awaited<ReturnType<typeof client.feed.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feed.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.feed.list.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.feed.list.get>>, { error: null }>['data'],
          ReturnType<typeof getFeedListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feed.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeedListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.feed.list.get({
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

export function getKpiDauDataSeriesQueryKey(
  options?: Parameters<typeof client.kpi.dau.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kpi', '/kpi/dau/data_series', keyArgs] as const
}

export function getKpiDauDataSeriesQueryOptions(
  options?: Parameters<typeof client.kpi.dau.data_series.get>[0],
) {
  return {
    queryKey: getKpiDauDataSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.kpi.dau.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKpiDauDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.kpi.dau.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kpi.dau.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.kpi.dau.data_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.kpi.dau.data_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKpiDauDataSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kpi.dau.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKpiDauDataSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.kpi.dau.data_series.get({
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

export function getKpiMauDataSeriesQueryKey(
  options?: Parameters<typeof client.kpi.mau.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kpi', '/kpi/mau/data_series', keyArgs] as const
}

export function getKpiMauDataSeriesQueryOptions(
  options?: Parameters<typeof client.kpi.mau.data_series.get>[0],
) {
  return {
    queryKey: getKpiMauDataSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.kpi.mau.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKpiMauDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.kpi.mau.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kpi.mau.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.kpi.mau.data_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.kpi.mau.data_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKpiMauDataSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kpi.mau.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKpiMauDataSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.kpi.mau.data_series.get({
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

export function getKpiNewUsersDataSeriesQueryKey(
  options?: Parameters<typeof client.kpi.new_users.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kpi', '/kpi/new_users/data_series', keyArgs] as const
}

export function getKpiNewUsersDataSeriesQueryOptions(
  options?: Parameters<typeof client.kpi.new_users.data_series.get>[0],
) {
  return {
    queryKey: getKpiNewUsersDataSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.kpi.new_users.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKpiNewUsersDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.kpi.new_users.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kpi.new_users.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.kpi.new_users.data_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.kpi.new_users.data_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKpiNewUsersDataSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kpi.new_users.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKpiNewUsersDataSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.kpi.new_users.data_series.get({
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

export function getKpiUninstallsDataSeriesQueryKey(
  options?: Parameters<typeof client.kpi.uninstalls.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kpi', '/kpi/uninstalls/data_series', keyArgs] as const
}

export function getKpiUninstallsDataSeriesQueryOptions(
  options?: Parameters<typeof client.kpi.uninstalls.data_series.get>[0],
) {
  return {
    queryKey: getKpiUninstallsDataSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.kpi.uninstalls.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKpiUninstallsDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.kpi.uninstalls.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.kpi.uninstalls.data_series.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.kpi.uninstalls.data_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.kpi.uninstalls.data_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKpiUninstallsDataSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kpi.uninstalls.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKpiUninstallsDataSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.kpi.uninstalls.data_series.get({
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

export function getMessagesScheduledBroadcastsQueryKey(
  options?: Parameters<typeof client.messages.scheduled_broadcasts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages/scheduled_broadcasts', keyArgs] as const
}

export function getMessagesScheduledBroadcastsQueryOptions(
  options?: Parameters<typeof client.messages.scheduled_broadcasts.get>[0],
) {
  return {
    queryKey: getMessagesScheduledBroadcastsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messages.scheduled_broadcasts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMessagesScheduledBroadcasts<
  TData = Extract<
    Awaited<ReturnType<typeof client.messages.scheduled_broadcasts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.messages.scheduled_broadcasts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.messages.scheduled_broadcasts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.messages.scheduled_broadcasts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagesScheduledBroadcastsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messages.scheduled_broadcasts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMessagesScheduledBroadcastsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messages.scheduled_broadcasts.get({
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

export function getSegmentsDataSeriesQueryKey(
  options?: Parameters<typeof client.segments.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['segments', '/segments/data_series', keyArgs] as const
}

export function getSegmentsDataSeriesQueryOptions(
  options?: Parameters<typeof client.segments.data_series.get>[0],
) {
  return {
    queryKey: getSegmentsDataSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.segments.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSegmentsDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.segments.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.segments.data_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.segments.data_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSegmentsDataSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSegmentsDataSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.segments.data_series.get({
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

export function getSegmentsDetailsQueryKey(
  options?: Parameters<typeof client.segments.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['segments', '/segments/details', keyArgs] as const
}

export function getSegmentsDetailsQueryOptions(
  options?: Parameters<typeof client.segments.details.get>[0],
) {
  return {
    queryKey: getSegmentsDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.segments.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSegmentsDetails<
  TData = Extract<Awaited<ReturnType<typeof client.segments.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.segments.details.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.segments.details.get>>, { error: null }>['data'],
          ReturnType<typeof getSegmentsDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSegmentsDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.segments.details.get({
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

export function getSegmentsListQueryKey(options?: Parameters<typeof client.segments.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['segments', '/segments/list', keyArgs] as const
}

export function getSegmentsListQueryOptions(
  options?: Parameters<typeof client.segments.list.get>[0],
) {
  return {
    queryKey: getSegmentsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.segments.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSegmentsList<
  TData = Extract<Awaited<ReturnType<typeof client.segments.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.segments.list.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.segments.list.get>>, { error: null }>['data'],
          ReturnType<typeof getSegmentsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSegmentsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.segments.list.get({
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

export function getSendsDataSeriesQueryKey(
  options?: Parameters<typeof client.sends.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sends', '/sends/data_series', keyArgs] as const
}

export function getSendsDataSeriesQueryOptions(
  options?: Parameters<typeof client.sends.data_series.get>[0],
) {
  return {
    queryKey: getSendsDataSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sends.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSendsDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.sends.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sends.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.sends.data_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.sends.data_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSendsDataSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sends.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSendsDataSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sends.data_series.get({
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

export function getSessionsDataSeriesQueryKey(
  options?: Parameters<typeof client.sessions.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sessions', '/sessions/data_series', keyArgs] as const
}

export function getSessionsDataSeriesQueryOptions(
  options?: Parameters<typeof client.sessions.data_series.get>[0],
) {
  return {
    queryKey: getSessionsDataSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sessions.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSessionsDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.sessions.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.sessions.data_series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.sessions.data_series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSessionsDataSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sessions.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSessionsDataSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sessions.data_series.get({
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

export function getSubscriptionStatusGetQueryKey(
  options?: Parameters<typeof client.subscription.status.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscription', '/subscription/status/get', keyArgs] as const
}

export function getSubscriptionStatusGetQueryOptions(
  options?: Parameters<typeof client.subscription.status.get.get>[0],
) {
  return {
    queryKey: getSubscriptionStatusGetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscription.status.get.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptionStatusGet<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscription.status.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.status.get.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.subscription.status.get.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.subscription.status.get.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionStatusGetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.status.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionStatusGetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscription.status.get.get({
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

export function getSubscriptionUserStatusQueryKey(
  options?: Parameters<typeof client.subscription.user.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscription', '/subscription/user/status', keyArgs] as const
}

export function getSubscriptionUserStatusQueryOptions(
  options?: Parameters<typeof client.subscription.user.status.get>[0],
) {
  return {
    queryKey: getSubscriptionUserStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscription.user.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptionUserStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscription.user.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.user.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.subscription.user.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.subscription.user.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionUserStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.user.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionUserStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscription.user.status.get({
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

export function getTemplatesEmailInfoQueryKey(
  options?: Parameters<typeof client.templates.email.info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/email/info', keyArgs] as const
}

export function getTemplatesEmailInfoQueryOptions(
  options?: Parameters<typeof client.templates.email.info.get>[0],
) {
  return {
    queryKey: getTemplatesEmailInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.templates.email.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesEmailInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.templates.email.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.email.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.email.info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.templates.email.info.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesEmailInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.email.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTemplatesEmailInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.templates.email.info.get({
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

export function getTemplatesEmailListQueryKey(
  options?: Parameters<typeof client.templates.email.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/email/list', keyArgs] as const
}

export function getTemplatesEmailListQueryOptions(
  options?: Parameters<typeof client.templates.email.list.get>[0],
) {
  return {
    queryKey: getTemplatesEmailListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.templates.email.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesEmailList<
  TData = Extract<
    Awaited<ReturnType<typeof client.templates.email.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.email.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.email.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.templates.email.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesEmailListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.email.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTemplatesEmailListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.templates.email.list.get({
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
