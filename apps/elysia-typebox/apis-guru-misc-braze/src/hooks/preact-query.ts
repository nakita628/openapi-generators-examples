import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function getCampaignsDataSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.campaigns.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.data_series.get>>['error'], null>,
>(options?: Parameters<typeof client.campaigns.data_series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.campaigns.data_series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCampaignsDataSeriesQueryKey>
  >({
    queryKey: getCampaignsDataSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.campaigns.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.campaigns.data_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignsDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaigns.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCampaignsDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCampaignsDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.campaigns.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.campaigns.data_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignsDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaigns.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCampaignsDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCampaignsDetailsQueryKey(
  options?: Parameters<typeof client.campaigns.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaigns', '/campaigns/details', keyArgs] as const
}

export function getCampaignsDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.campaigns.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.details.get>>['error'], null>,
>(options?: Parameters<typeof client.campaigns.details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.campaigns.details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCampaignsDetailsQueryKey>
  >({
    queryKey: getCampaignsDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.campaigns.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.campaigns.details.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignsDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaigns.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCampaignsDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCampaignsDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.campaigns.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.campaigns.details.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignsDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaigns.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCampaignsDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCampaignsListQueryKey(
  options?: Parameters<typeof client.campaigns.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaigns', '/campaigns/list', keyArgs] as const
}

export function getCampaignsListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.campaigns.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.list.get>>['error'], null>,
>(options?: Parameters<typeof client.campaigns.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.campaigns.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCampaignsListQueryKey>
  >({
    queryKey: getCampaignsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.campaigns.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCampaignsList<
  TData = Extract<Awaited<ReturnType<typeof client.campaigns.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.campaigns.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaigns.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCampaignsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCampaignsList<
  TData = Extract<Awaited<ReturnType<typeof client.campaigns.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.campaigns.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaigns.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCampaignsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCanvasDataSeriesQueryKey(
  options?: Parameters<typeof client.canvas.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['canvas', '/canvas/data_series', keyArgs] as const
}

export function getCanvasDataSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.canvas.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.canvas.data_series.get>>['error'], null>,
>(options?: Parameters<typeof client.canvas.data_series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.canvas.data_series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCanvasDataSeriesQueryKey>
  >({
    queryKey: getCanvasDataSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.canvas.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.canvas.data_series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCanvasDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.canvas.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCanvasDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCanvasDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.canvas.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.canvas.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.canvas.data_series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCanvasDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.canvas.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCanvasDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCanvasDataSummaryQueryKey(
  options?: Parameters<typeof client.canvas.data_summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['canvas', '/canvas/data_summary', keyArgs] as const
}

export function getCanvasDataSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.canvas.data_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.canvas.data_summary.get>>['error'], null>,
>(options?: Parameters<typeof client.canvas.data_summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.canvas.data_summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCanvasDataSummaryQueryKey>
  >({
    queryKey: getCanvasDataSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.canvas.data_summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.canvas.data_summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCanvasDataSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.canvas.data_summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCanvasDataSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCanvasDataSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.canvas.data_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.canvas.data_summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.canvas.data_summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCanvasDataSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.canvas.data_summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCanvasDataSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCanvasDetailsQueryKey(
  options?: Parameters<typeof client.canvas.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['canvas', '/canvas/details', keyArgs] as const
}

export function getCanvasDetailsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.canvas.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.canvas.details.get>>['error'], null>,
>(options?: Parameters<typeof client.canvas.details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.canvas.details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCanvasDetailsQueryKey>
  >({
    queryKey: getCanvasDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.canvas.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCanvasDetails<
  TData = Extract<Awaited<ReturnType<typeof client.canvas.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.canvas.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.canvas.details.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCanvasDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.canvas.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCanvasDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCanvasDetails<
  TData = Extract<Awaited<ReturnType<typeof client.canvas.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.canvas.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.canvas.details.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCanvasDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.canvas.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCanvasDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCanvasListQueryKey(options?: Parameters<typeof client.canvas.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['canvas', '/canvas/list', keyArgs] as const
}

export function getCanvasListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.canvas.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.canvas.list.get>>['error'], null>,
>(options?: Parameters<typeof client.canvas.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.canvas.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCanvasListQueryKey>
  >({
    queryKey: getCanvasListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.canvas.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCanvasList<
  TData = Extract<Awaited<ReturnType<typeof client.canvas.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.canvas.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.canvas.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCanvasListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.canvas.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCanvasListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCanvasList<
  TData = Extract<Awaited<ReturnType<typeof client.canvas.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.canvas.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.canvas.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCanvasListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.canvas.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCanvasListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getContentBlocksInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.content_blocks.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content_blocks.info.get>>['error'], null>,
>(options?: Parameters<typeof client.content_blocks.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.content_blocks.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContentBlocksInfoQueryKey>
  >({
    queryKey: getContentBlocksInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.content_blocks.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.content_blocks.info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentBlocksInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content_blocks.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContentBlocksInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContentBlocksInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.content_blocks.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content_blocks.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.content_blocks.info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentBlocksInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content_blocks.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContentBlocksInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContentBlocksListQueryKey(
  options?: Parameters<typeof client.content_blocks.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['content_blocks', '/content_blocks/list', keyArgs] as const
}

export function getContentBlocksListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.content_blocks.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content_blocks.list.get>>['error'], null>,
>(options?: Parameters<typeof client.content_blocks.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.content_blocks.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContentBlocksListQueryKey>
  >({
    queryKey: getContentBlocksListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.content_blocks.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.content_blocks.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentBlocksListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content_blocks.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContentBlocksListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContentBlocksList<
  TData = Extract<
    Awaited<ReturnType<typeof client.content_blocks.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content_blocks.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.content_blocks.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentBlocksListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content_blocks.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContentBlocksListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEmailHardBouncesQueryKey(
  options?: Parameters<typeof client.email.hard_bounces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['email', '/email/hard_bounces', keyArgs] as const
}

export function getEmailHardBouncesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.email.hard_bounces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.email.hard_bounces.get>>['error'], null>,
>(options?: Parameters<typeof client.email.hard_bounces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.email.hard_bounces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailHardBouncesQueryKey>
  >({
    queryKey: getEmailHardBouncesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.email.hard_bounces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.email.hard_bounces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailHardBouncesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.email.hard_bounces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEmailHardBouncesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmailHardBounces<
  TData = Extract<
    Awaited<ReturnType<typeof client.email.hard_bounces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.email.hard_bounces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.email.hard_bounces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailHardBouncesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.email.hard_bounces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEmailHardBouncesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEmailUnsubscribesQueryKey(
  options?: Parameters<typeof client.email.unsubscribes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['email', '/email/unsubscribes', keyArgs] as const
}

export function getEmailUnsubscribesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.email.unsubscribes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.email.unsubscribes.get>>['error'], null>,
>(options?: Parameters<typeof client.email.unsubscribes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.email.unsubscribes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailUnsubscribesQueryKey>
  >({
    queryKey: getEmailUnsubscribesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.email.unsubscribes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.email.unsubscribes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailUnsubscribesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.email.unsubscribes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEmailUnsubscribesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmailUnsubscribes<
  TData = Extract<
    Awaited<ReturnType<typeof client.email.unsubscribes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.email.unsubscribes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.email.unsubscribes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailUnsubscribesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.email.unsubscribes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEmailUnsubscribesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventsDataSeriesQueryKey(
  options?: Parameters<typeof client.events.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/data_series', keyArgs] as const
}

export function getEventsDataSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.events.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.data_series.get>>['error'], null>,
>(options?: Parameters<typeof client.events.data_series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.data_series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsDataSeriesQueryKey>
  >({
    queryKey: getEventsDataSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.data_series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.events.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.data_series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventsListQueryKey(options?: Parameters<typeof client.events.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/list', keyArgs] as const
}

export function getEventsListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.list.get>>['error'], null>,
>(options?: Parameters<typeof client.events.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsListQueryKey>
  >({
    queryKey: getEventsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEventsList<
  TData = Extract<Awaited<ReturnType<typeof client.events.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsList<
  TData = Extract<Awaited<ReturnType<typeof client.events.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFeedDataSeriesQueryKey(
  options?: Parameters<typeof client.feed.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feed', '/feed/data_series', keyArgs] as const
}

export function getFeedDataSeriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.feed.data_series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feed.data_series.get>>['error'], null>,
>(options?: Parameters<typeof client.feed.data_series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.feed.data_series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeedDataSeriesQueryKey>
  >({
    queryKey: getFeedDataSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.feed.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFeedDataSeries<
  TData = Extract<Awaited<ReturnType<typeof client.feed.data_series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feed.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.feed.data_series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeedDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feed.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeedDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeedDataSeries<
  TData = Extract<Awaited<ReturnType<typeof client.feed.data_series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feed.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.feed.data_series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeedDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feed.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeedDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFeedDetailsQueryKey(options?: Parameters<typeof client.feed.details.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feed', '/feed/details', keyArgs] as const
}

export function getFeedDetailsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.feed.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feed.details.get>>['error'], null>,
>(options?: Parameters<typeof client.feed.details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.feed.details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeedDetailsQueryKey>
  >({
    queryKey: getFeedDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.feed.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFeedDetails<
  TData = Extract<Awaited<ReturnType<typeof client.feed.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feed.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.feed.details.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeedDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feed.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeedDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeedDetails<
  TData = Extract<Awaited<ReturnType<typeof client.feed.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feed.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.feed.details.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeedDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feed.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeedDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFeedListQueryKey(options?: Parameters<typeof client.feed.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feed', '/feed/list', keyArgs] as const
}

export function getFeedListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.feed.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feed.list.get>>['error'], null>,
>(options?: Parameters<typeof client.feed.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.feed.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeedListQueryKey>
  >({
    queryKey: getFeedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.feed.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFeedList<
  TData = Extract<Awaited<ReturnType<typeof client.feed.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feed.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.feed.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feed.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeedList<
  TData = Extract<Awaited<ReturnType<typeof client.feed.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feed.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.feed.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feed.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKpiDauDataSeriesQueryKey(
  options?: Parameters<typeof client.kpi.dau.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kpi', '/kpi/dau/data_series', keyArgs] as const
}

export function getKpiDauDataSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.kpi.dau.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kpi.dau.data_series.get>>['error'], null>,
>(options?: Parameters<typeof client.kpi.dau.data_series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.kpi.dau.data_series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKpiDauDataSeriesQueryKey>
  >({
    queryKey: getKpiDauDataSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kpi.dau.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.kpi.dau.data_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKpiDauDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kpi.dau.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKpiDauDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKpiDauDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.kpi.dau.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kpi.dau.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.kpi.dau.data_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKpiDauDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kpi.dau.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKpiDauDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKpiMauDataSeriesQueryKey(
  options?: Parameters<typeof client.kpi.mau.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kpi', '/kpi/mau/data_series', keyArgs] as const
}

export function getKpiMauDataSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.kpi.mau.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kpi.mau.data_series.get>>['error'], null>,
>(options?: Parameters<typeof client.kpi.mau.data_series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.kpi.mau.data_series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKpiMauDataSeriesQueryKey>
  >({
    queryKey: getKpiMauDataSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kpi.mau.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.kpi.mau.data_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKpiMauDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kpi.mau.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKpiMauDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKpiMauDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.kpi.mau.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kpi.mau.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.kpi.mau.data_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKpiMauDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kpi.mau.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKpiMauDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKpiNewUsersDataSeriesQueryKey(
  options?: Parameters<typeof client.kpi.new_users.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kpi', '/kpi/new_users/data_series', keyArgs] as const
}

export function getKpiNewUsersDataSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.kpi.new_users.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kpi.new_users.data_series.get>>['error'], null>,
>(options?: Parameters<typeof client.kpi.new_users.data_series.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.kpi.new_users.data_series.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKpiNewUsersDataSeriesQueryKey>
  >({
    queryKey: getKpiNewUsersDataSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kpi.new_users.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.kpi.new_users.data_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKpiNewUsersDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kpi.new_users.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKpiNewUsersDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKpiNewUsersDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.kpi.new_users.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kpi.new_users.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.kpi.new_users.data_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKpiNewUsersDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kpi.new_users.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKpiNewUsersDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKpiUninstallsDataSeriesQueryKey(
  options?: Parameters<typeof client.kpi.uninstalls.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kpi', '/kpi/uninstalls/data_series', keyArgs] as const
}

export function getKpiUninstallsDataSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.kpi.uninstalls.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.kpi.uninstalls.data_series.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.kpi.uninstalls.data_series.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.kpi.uninstalls.data_series.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKpiUninstallsDataSeriesQueryKey>
  >({
    queryKey: getKpiUninstallsDataSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kpi.uninstalls.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.kpi.uninstalls.data_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKpiUninstallsDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kpi.uninstalls.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKpiUninstallsDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKpiUninstallsDataSeries<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.kpi.uninstalls.data_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKpiUninstallsDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kpi.uninstalls.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKpiUninstallsDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMessagesScheduledBroadcastsQueryKey(
  options?: Parameters<typeof client.messages.scheduled_broadcasts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages/scheduled_broadcasts', keyArgs] as const
}

export function getMessagesScheduledBroadcastsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.messages.scheduled_broadcasts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.messages.scheduled_broadcasts.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.messages.scheduled_broadcasts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.messages.scheduled_broadcasts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesScheduledBroadcastsQueryKey>
  >({
    queryKey: getMessagesScheduledBroadcastsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messages.scheduled_broadcasts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.messages.scheduled_broadcasts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesScheduledBroadcastsQueryKey>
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
      ...getMessagesScheduledBroadcastsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMessagesScheduledBroadcasts<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.messages.scheduled_broadcasts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesScheduledBroadcastsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messages.scheduled_broadcasts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMessagesScheduledBroadcastsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSegmentsDataSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.segments.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.data_series.get>>['error'], null>,
>(options?: Parameters<typeof client.segments.data_series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.segments.data_series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSegmentsDataSeriesQueryKey>
  >({
    queryKey: getSegmentsDataSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.segments.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.segments.data_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSegmentsDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSegmentsDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.segments.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.segments.data_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSegmentsDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSegmentsDetailsQueryKey(
  options?: Parameters<typeof client.segments.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['segments', '/segments/details', keyArgs] as const
}

export function getSegmentsDetailsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.segments.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.details.get>>['error'], null>,
>(options?: Parameters<typeof client.segments.details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.segments.details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSegmentsDetailsQueryKey>
  >({
    queryKey: getSegmentsDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.segments.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSegmentsDetails<
  TData = Extract<Awaited<ReturnType<typeof client.segments.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.segments.details.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSegmentsDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSegmentsDetails<
  TData = Extract<Awaited<ReturnType<typeof client.segments.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.segments.details.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSegmentsDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSegmentsListQueryKey(options?: Parameters<typeof client.segments.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['segments', '/segments/list', keyArgs] as const
}

export function getSegmentsListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.segments.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.list.get>>['error'], null>,
>(options?: Parameters<typeof client.segments.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.segments.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSegmentsListQueryKey>
  >({
    queryKey: getSegmentsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.segments.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSegmentsList<
  TData = Extract<Awaited<ReturnType<typeof client.segments.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.segments.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSegmentsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSegmentsList<
  TData = Extract<Awaited<ReturnType<typeof client.segments.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.segments.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSegmentsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSendsDataSeriesQueryKey(
  options?: Parameters<typeof client.sends.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sends', '/sends/data_series', keyArgs] as const
}

export function getSendsDataSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sends.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sends.data_series.get>>['error'], null>,
>(options?: Parameters<typeof client.sends.data_series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sends.data_series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSendsDataSeriesQueryKey>
  >({
    queryKey: getSendsDataSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sends.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sends.data_series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSendsDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sends.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSendsDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSendsDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.sends.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sends.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sends.data_series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSendsDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sends.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSendsDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSessionsDataSeriesQueryKey(
  options?: Parameters<typeof client.sessions.data_series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sessions', '/sessions/data_series', keyArgs] as const
}

export function getSessionsDataSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sessions.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.data_series.get>>['error'], null>,
>(options?: Parameters<typeof client.sessions.data_series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sessions.data_series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSessionsDataSeriesQueryKey>
  >({
    queryKey: getSessionsDataSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sessions.data_series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sessions.data_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sessions.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSessionsDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSessionsDataSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.sessions.data_series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.data_series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sessions.data_series.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsDataSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sessions.data_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSessionsDataSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubscriptionStatusGetQueryKey(
  options?: Parameters<typeof client.subscription.status.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscription', '/subscription/status/get', keyArgs] as const
}

export function getSubscriptionStatusGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscription.status.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.status.get.get>>['error'], null>,
>(options?: Parameters<typeof client.subscription.status.get.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.subscription.status.get.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionStatusGetQueryKey>
  >({
    queryKey: getSubscriptionStatusGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscription.status.get.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.subscription.status.get.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionStatusGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.status.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSubscriptionStatusGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubscriptionStatusGet<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscription.status.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.status.get.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.subscription.status.get.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionStatusGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.status.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSubscriptionStatusGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubscriptionUserStatusQueryKey(
  options?: Parameters<typeof client.subscription.user.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscription', '/subscription/user/status', keyArgs] as const
}

export function getSubscriptionUserStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscription.user.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.user.status.get>>['error'], null>,
>(options?: Parameters<typeof client.subscription.user.status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.subscription.user.status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionUserStatusQueryKey>
  >({
    queryKey: getSubscriptionUserStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscription.user.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.subscription.user.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionUserStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.user.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSubscriptionUserStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubscriptionUserStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscription.user.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.user.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.subscription.user.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionUserStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.user.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSubscriptionUserStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTemplatesEmailInfoQueryKey(
  options?: Parameters<typeof client.templates.email.info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/email/info', keyArgs] as const
}

export function getTemplatesEmailInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.templates.email.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.email.info.get>>['error'], null>,
>(options?: Parameters<typeof client.templates.email.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.templates.email.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesEmailInfoQueryKey>
  >({
    queryKey: getTemplatesEmailInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.templates.email.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.templates.email.info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesEmailInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.email.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTemplatesEmailInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTemplatesEmailInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.templates.email.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.email.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.templates.email.info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesEmailInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.email.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTemplatesEmailInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTemplatesEmailListQueryKey(
  options?: Parameters<typeof client.templates.email.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/email/list', keyArgs] as const
}

export function getTemplatesEmailListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.templates.email.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.email.list.get>>['error'], null>,
>(options?: Parameters<typeof client.templates.email.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.templates.email.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesEmailListQueryKey>
  >({
    queryKey: getTemplatesEmailListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.templates.email.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.templates.email.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesEmailListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.email.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTemplatesEmailListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTemplatesEmailList<
  TData = Extract<
    Awaited<ReturnType<typeof client.templates.email.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.email.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.templates.email.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesEmailListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.email.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTemplatesEmailListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
